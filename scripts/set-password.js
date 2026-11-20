// Ganti password user.
// Pemakaian: npm run set-password -- <username>
// Password diminta lewat input tersembunyi (tidak masuk riwayat shell).

import readline from 'node:readline';
import { db, hash } from '../db.js';

const username = process.argv[2];

if (!username) {
  console.error('Pemakaian: npm run set-password -- <username>');
  process.exit(1);
}

const user = db.prepare('SELECT id FROM users WHERE username = ?').get(username);

if (!user) {
  console.error(`User "${username}" tidak ditemukan.`);
  process.exit(1);
}

function askHidden(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => {
      if (s.includes(question)) rl.output.write(s);
    };
    rl.question(question, (answer) => {
      rl.close();
      process.stdout.write('\n');
      resolve(answer);
    });
  });
}

const password = await askHidden('Password baru (min. 8 karakter): ');

if (password.length < 8) {
  console.error('Password terlalu pendek. Minimal 8 karakter.');
  process.exit(1);
}

const confirm = await askHidden('Ulangi password: ');

if (password !== confirm) {
  console.error('Password tidak sama.');
  process.exit(1);
}

db.prepare('UPDATE users SET pass = ? WHERE id = ?').run(hash(password), user.id);

console.log(`Password user "${username}" berhasil diganti.`);
