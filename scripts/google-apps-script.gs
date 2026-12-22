/**
 * Google Apps Script Web App for Date Randomizer
 * Handles:
 *  1. Reading your live "Date Ideas" Google Sheet (doGet)
 *  2. Generating live Gemini AI surprise ideas with your API key kept HIDDEN
 *     on Google's server side via Script Properties (doPost, action: "surprise")
 *  3. Marking existing sheet ideas Done ("Yes") or appending Surprise picks
 *     as new completed rows + updating Row 6 formulas (doPost, action: "complete")
 *
 * One-time setup:
 *  1. Paste this entire file into Extensions -> Apps Script in your Sheet and Save.
 *  2. In Apps Script left sidebar, click Project Settings (gear icon) -> Script Properties:
 *     - Click "Add script property"
 *     - Property: GEMINI_API_KEY
 *     - Value:    <paste your Gemini API key>
 *     - Click "Save script properties"
 *  3. Click Deploy -> Manage deployments -> Edit (pencil) -> Version: "New version"
 *     -> Execute as: Me -> Who has access: Anyone -> Deploy.
 *     (Your Web App URL stays the exact same!)
 */

const SHEET_NAME = 'Date Ideas';
const GEMINI_MODELS = [
  'gemini-3.1-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-3-flash-preview',
  'gemini-flash-latest',
];

function doGet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const values = sheet.getDataRange().getValues();
  const ideas = parseIdeas_(values);
  const hasKey = Boolean(getGeminiKey_());
  return jsonOut_({
    ok: true,
    live: true,
    aiReady: hasKey,
    ideas,
  });
}

// Run this function ONCE from the Apps Script toolbar ("authorizeGemini" -> Run)
// to approve external Gemini API requests and verify everything works.
function authorizeGemini() {
  const result = handleSurprise_({ where: 'sf', time: 'daytime' });
  Logger.log(result.getContent());
}

function doPost(e) {
  const payload = JSON.parse((e && e.postData && e.postData.contents) || '{}');

  if (payload.action === 'surprise') {
    return handleSurprise_(payload);
  }

  return handleComplete_(payload);
}

function handleSurprise_(payload) {
  const apiKey = getGeminiKey_();
  if (!apiKey) {
    return jsonOut_({
      ok: false,
      code: 'NO_SERVER_KEY',
      error:
        'GEMINI_API_KEY is not set in Apps Script -> Project Settings -> Script Properties.',
    });
  }

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const ideas = parseIdeas_(sheet.getDataRange().getValues());
  const where = payload.where === 'bay-area' ? 'bay-area' : 'sf';
  const time = ['daytime', 'nighttime', 'both'].includes(payload.time)
    ? payload.time
    : 'daytime';
  const vibeHint = String(payload.vibeHint || '').trim();
  const recentTitles = Array.isArray(payload.recentTitles)
    ? payload.recentTitles.slice(-20)
    : [];

  const prompt = buildSurprisePrompt_(where, time, vibeHint, ideas, recentTitles);
  const requestBody = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 1.05,
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          title: { type: 'STRING' },
          where: { type: 'STRING', enum: ['San Francisco', 'Bay Area'] },
          timeOfDay: { type: 'STRING', enum: ['Daytime', 'Evening', 'Either'] },
          seasonal: { type: 'STRING' },
          vibe: { type: 'STRING' },
          location: { type: 'STRING' },
          notes: { type: 'STRING' },
        },
        required: [
          'title',
          'where',
          'timeOfDay',
          'seasonal',
          'vibe',
          'location',
          'notes',
        ],
      },
    },
  };

  let lastErr = 'Gemini API did not respond.';
  for (let i = 0; i < GEMINI_MODELS.length; i++) {
    const model = GEMINI_MODELS[i];
    const url =
      'https://generativelanguage.googleapis.com/v1beta/models/' +
      encodeURIComponent(model) +
      ':generateContent';

    const resp = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      headers: { 'x-goog-api-key': apiKey },
      payload: JSON.stringify(requestBody),
      muteHttpExceptions: true,
    });

    const code = resp.getResponseCode();
    const text = resp.getContentText();

    if (code >= 200 && code < 300) {
      const data = JSON.parse(text);
      const parts =
        (data.candidates &&
          data.candidates[0] &&
          data.candidates[0].content &&
          data.candidates[0].content.parts) ||
        [];
      const rawJson = parts
        .map(function (p) {
          return p.text || '';
        })
        .join('')
        .trim();

      const parsed = JSON.parse(rawJson);
      const idea = {
        id: 'ai-' + Date.now() + '-' + Math.floor(Math.random() * 10000),
        title: String(parsed.title || '').trim(),
        where:
          where === 'sf'
            ? 'San Francisco'
            : parsed.where === 'San Francisco'
              ? 'San Francisco'
              : 'Bay Area',
        timeOfDay:
          parsed.timeOfDay || (time === 'nighttime' ? 'Evening' : 'Daytime'),
        seasonal: parsed.seasonal || 'No',
        vibe: parsed.vibe || 'Live AI Pick',
        location: String(parsed.location || '').trim(),
        notes: String(parsed.notes || '').trim(),
        source: 'surprise',
        generatedBy: 'ai',
      };

      if (idea.title) {
        return jsonOut_({ ok: true, model: model, idea: idea });
      }
    } else {
      lastErr = model + ' returned HTTP ' + code;
      try {
        const errObj = JSON.parse(text);
        if (errObj && errObj.error && errObj.error.message) {
          lastErr = errObj.error.message;
        }
      } catch (ignore) {}
      // Only fall through to next model on transient 404/429/500/503 errors
      if (code === 401 || code === 403) {
        break;
      }
    }
  }

  return jsonOut_({ ok: false, error: lastErr });
}

function handleComplete_(payload) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const values = sheet.getDataRange().getValues();

  if (payload.source === 'surprise') {
    const lastRow = findLastDataRow_(values);
    const nextRow = Math.max(lastRow + 1, 9);
    sheet.getRange(nextRow, 2, 1, 7).setValues([
      [
        payload.title || '',
        'Yes',
        payload.where || 'San Francisco',
        payload.seasonal || 'No',
        payload.timeOfDay || 'Either',
        payload.location || '',
        payload.notes || '',
      ],
    ]);
    // Keep summary row formulas covering the new row
    sheet.getRange('B6:G6').setFormulas([
      [
        '=COUNTA(B9:B' + nextRow + ')',
        '=COUNTIF(C9:C' + nextRow + ',"Yes")',
        '',
        '=COUNTIF(C9:C' + nextRow + ',"No")',
        '',
        '=IF(COUNTA(B9:B' +
          nextRow +
          ')=0,0,COUNTIF(C9:C' +
          nextRow +
          ',"Yes")/COUNTA(B9:B' +
          nextRow +
          '))',
      ],
    ]);
    const updated = parseIdeas_(sheet.getDataRange().getValues());
    return jsonOut_({
      ok: true,
      action: 'appended',
      sheetRow: nextRow,
      ideas: updated,
    });
  }

  // Existing sheet idea -> set Done Before? (Column C) to "Yes"
  const ideas = parseIdeas_(values);
  const targetTitle = String(payload.title || '').trim().toLowerCase();
  const match =
    ideas.find(function (i) {
      return i.sheetRow === Number(payload.sheetRow);
    }) ||
    ideas.find(function (i) {
      return i.title.toLowerCase() === targetTitle;
    });

  if (!match) {
    return jsonOut_({ ok: false, error: 'Date idea row not found.' });
  }

  sheet.getRange(match.sheetRow, 3).setValue('Yes');
  const updated = parseIdeas_(sheet.getDataRange().getValues());
  return jsonOut_({
    ok: true,
    action: 'updated',
    sheetRow: match.sheetRow,
    ideas: updated,
  });
}

function buildSurprisePrompt_(where, time, vibeHint, existingIdeas, recentTitles) {
  const whereLine =
    where === 'sf'
      ? 'Location requirement: MUST be strictly inside San Francisco proper (SF neighborhoods only).'
      : 'Location requirement: General Bay Area (anywhere across the SF Bay Area — e.g., Marin/Sausalito/Point Reyes, East Bay/Oakland/Berkeley/Alameda, Peninsula/Half Moon Bay/Woodside/Palo Alto, South Bay/San Jose/Saratoga/Los Gatos, or SF — leaning toward memorable Bay Area gems).';

  const timeLine =
    time === 'daytime'
      ? 'Time of day requirement: Daytime date (morning, brunch, afternoon, sunlit). Set timeOfDay to "Daytime".'
      : time === 'nighttime'
        ? 'Time of day requirement: Nighttime / Evening date (sunset, dinner, cozy night outing, lights, music, stargazing). Set timeOfDay to "Evening".'
        : 'Time of day requirement: Either Daytime or Evening (pick whichever fits your best idea). Set timeOfDay to "Daytime", "Evening", or "Either".';

  const existingList = existingIdeas
    .map(function (i) {
      return '- ' + i.title;
    })
    .join('\n');

  const recentList = recentTitles
    .map(function (t) {
      return '- ' + t;
    })
    .join('\n');

  const moodLine = vibeHint
    ? 'Extra mood / craving hint: "' + vibeHint + '" (incorporate naturally).'
    : 'Make it specific, romantic, cozy, or delightfully local — charming pairings like a beloved bakery + scenic walk, hidden garden + great Asian eats, quirky local spot + dessert, or memorable evening outing.';

  return [
    'You are a thoughtful San Francisco & Bay Area local curating a single fresh, real, specific date idea for a couple.',
    whereLine,
    timeLine,
    moodLine,
    '',
    'Existing date list (match their taste for local bakeries, coffee, Asian food, markets, parks, and cozy nights, and DO NOT repeat or closely duplicate any of these):',
    existingList,
    recentList ? '\nAlso DO NOT repeat these recently generated ideas:\n' + recentList : '',
    '',
    'Rules:',
    '- Recommend real, actual places/neighborhoods in the Bay Area (never invent fake restaurant names).',
    '- Pair 1-2 cohesive stops when natural (like "Spot A + Spot B").',
    '- Keep `vibe` short (2-3 words, e.g. "Pastries & Views", "Lantern Cozy", "Coastal Gem").',
    '- Set `where` to "San Francisco" (if inside SF) or "Bay Area" (if outside SF).',
    '- In `notes`, include practical tips (best time/days, reservations, parking/transit, or what to order) in 1-2 concise sentences.',
    '- Set `seasonal` to "No" unless specifically seasonal.',
  ].join('\n');
}

function getGeminiKey_() {
  return String(
    PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY') || ''
  ).trim();
}

function parseIdeas_(values) {
  const headerIdx = values.findIndex(function (r) {
    return r.some(function (c) {
      return String(c).trim() === 'Date Idea';
    });
  });
  if (headerIdx === -1) return [];
  const headers = values[headerIdx].map(function (h) {
    return String(h).trim();
  });
  const col = function (name) {
    return headers.indexOf(name);
  };
  const out = [];
  for (let i = headerIdx + 1; i < values.length; i++) {
    const r = values[i];
    const title = String(r[col('Date Idea')] || '').trim();
    if (!title) continue;
    const sheetRow = i + 1;
    out.push({
      id: 'sheet-row-' + sheetRow,
      sheetRow: sheetRow,
      title: title,
      done: ['yes', 'true', 'done', '✓'].includes(
        String(r[col('Done Before?')] || '')
          .trim()
          .toLowerCase()
      ),
      where: String(r[col('Where')] || 'San Francisco').trim(),
      seasonal: String(r[col('Seasonal?')] || 'No').trim(),
      timeOfDay: String(r[col('Time of Day')] || 'Either').trim(),
      location: String(
        r[col('Specific Location / Neighborhood')] || ''
      ).trim(),
      notes: String(r[col('Notes / Hours / Tips')] || '').trim(),
      source: 'sheet',
    });
  }
  return out;
}

function findLastDataRow_(values) {
  let last = 8;
  for (let i = 8; i < values.length; i++) {
    if (String(values[i][1] || '').trim()) last = i + 1;
  }
  return last;
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
