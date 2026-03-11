const fs = require('fs');
const path = require('path');
const https = require('https');

const screens = [
  {"name":"Environment Variables Settings","url":"https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sX2JlYjUxZWJkNDA2MjQ3ZjhhNDExODRiOTg3NmZmZDE4EgoSBhDb1OauEhgBkgEjCgpwcm9qZWN0X2lkEhVCEzU0NjEwNDgyMTQxNjczNTAxNTE&filename=&opi=89354086"},
  {"name":"Dashboard Overview","url":"https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sX2U3N2U1M2M0NWMzZjRjMDM5OTkxNTc4MGRmMTdlYzE0EgoSBhDb1OauEhgBkgEjCgpwcm9qZWN0X2lkEhVCEzU0NjEwNDgyMTQxNjczNTAxNTE&filename=&opi=89354086"},
  {"name":"Project Analytics","url":"https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sXzMzZTIwMmQwNmY5NTRjMTE4ZWI4YTg0MzAzMGFiMTY0EgoSBhDb1OauEhgBkgEjCgpwcm9qZWN0X2lkEhVCEzU0NjEwNDgyMTQxNjczNTAxNTE&filename=&opi=89354086"},
  {"name":"Project Logs","url":"https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sXzNjYTRlMmFjMGIxMDQwODJhYjZiMjYyMTFhOThlYTRmEgoSBhDb1OauEhgBkgEjCgpwcm9qZWN0X2lkEhVCEzU0NjEwNDgyMTQxNjczNTAxNTE&filename=&opi=89354086"},
  {"name":"Login Page","url":"https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sXzk3ODk5ZDJiZGE0MDQyZTZiYjllMTdhOTE3NWYzZGFkEgoSBhDb1OauEhgBkgEjCgpwcm9qZWN0X2lkEhVCEzU0NjEwNDgyMTQxNjczNTAxNTE&filename=&opi=89354086"}
];

screens.forEach(s => {
  const filename = path.join(__dirname, '..', 'src', 'app', s.name.replace(/ /g, '_') + '.html');
  https.get(s.url, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => fs.writeFileSync(filename, data));
  });
});
