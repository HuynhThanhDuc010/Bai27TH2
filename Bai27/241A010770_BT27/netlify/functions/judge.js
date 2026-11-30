// Netlify Function: proxy an individual Java test to Judge0 CE.
// The browser receives tokens/status only; API credentials remain server-side.
const normalize = value => String(value ?? '').replace(/\r/g, '').trim().split('\n').map(line => line.trimEnd()).join('\n');

exports.handler = async function (event) {
  if (event.httpMethod === 'OPTIONS') return json(204, {});
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed.' });
  let payload;
  try { payload = JSON.parse(event.body || '{}'); }
  catch { return json(400, { error: 'Dữ liệu gửi lên không phải JSON hợp lệ.' }); }

  const endpoint = (process.env.JUDGE0_ENDPOINT || 'https://ce.judge0.com').replace(/\/+$/, '');
  const headers = { 'Content-Type': 'application/json' };
  if (process.env.JUDGE0_API_KEY) headers['X-Auth-Token'] = process.env.JUDGE0_API_KEY;
  if (process.env.JUDGE0_RAPIDAPI_KEY) {
    headers['X-RapidAPI-Key'] = process.env.JUDGE0_RAPIDAPI_KEY;
    headers['X-RapidAPI-Host'] = process.env.JUDGE0_RAPIDAPI_HOST || 'judge0-ce.p.rapidapi.com';
  }

  try {
    if (payload.action === 'create') {
      const { sourceCode, stdin } = payload;
      if (typeof sourceCode !== 'string' || !sourceCode.trim()) return json(400, { error: 'Mã nguồn Java đang trống.' });
      if (typeof stdin !== 'string') return json(400, { error: 'Thiếu dữ liệu đầu vào của test.' });
      if (sourceCode.length > 50000 || stdin.length > 10000) return json(413, { error: 'Mã nguồn hoặc dữ liệu test vượt giới hạn.' });
      const response = await fetch(`${endpoint}/submissions?base64_encoded=false&wait=false`, {
        method: 'POST', headers,
        body: JSON.stringify({ source_code: sourceCode, language_id: 62, stdin, cpu_time_limit: 3, wall_time_limit: 5, memory_limit: 128000 })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.token) {
        const detail = data.error || data.message || data.status?.description || `Judge0 HTTP ${response.status}`;
        return json(502, { error: `Không tạo được lượt chạy trên Judge0: ${detail}. Kiểm tra endpoint/API key trong Netlify.` });
      }
      return json(200, { token: data.token });
    }

    if (payload.action === 'poll') {
      const { token, expectedOutput } = payload;
      if (typeof token !== 'string' || typeof expectedOutput !== 'string') return json(400, { error: 'Thiếu token hoặc kết quả mong đợi.' });
      const response = await fetch(`${endpoint}/submissions/${encodeURIComponent(token)}?base64_encoded=false&fields=stdout,stderr,compile_output,message,status`, { headers });
      if (!response.ok) throw new Error(`Không đọc được kết quả Judge0 (HTTP ${response.status}).`);
      const result = await response.json();
      const statusId = result.status?.id;
      if (!statusId || statusId <= 2) return json(200, { pending: true, status: result.status?.description || 'Đang chờ' });
      const status = result.status.description || 'Unknown';
      if (statusId !== 3) {
        const detail = result.compile_output || result.stderr || result.message || status;
        return json(200, { pending: false, passed: false, status, detail: String(detail).slice(0, 1200) });
      }
      const passed = normalize(result.stdout) === normalize(expectedOutput);
      return json(200, { pending: false, passed, status: passed ? 'Accepted · đúng đầu ra' : 'Wrong Answer · sai đầu ra' });
    }
    return json(400, { error: 'Action không hợp lệ. Dùng create hoặc poll.' });
  } catch (error) {
    return json(502, { error: `Lỗi kết nối Judge0: ${error.message}` });
  }
};

function json(statusCode, body) {
  return { statusCode, headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(body) };
}
