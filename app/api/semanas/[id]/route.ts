import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const SEMANA_JSON_DIR = path.join(process.cwd(), 'semana-json');

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const semanaId = parseInt(params.id, 10);
  if (isNaN(semanaId) || semanaId < 1 || semanaId > 10) {
    return NextResponse.json({ error: 'Semana inválida' }, { status: 400 });
  }

  const semanaDir = path.join(SEMANA_JSON_DIR, `semana${semanaId}`);

  function loadDir(subdir: string) {
    const dir = path.join(semanaDir, subdir);
    if (!fs.existsSync(dir)) return [];
    return fs.readdirSync(dir)
      .filter(f => f.endsWith('.json'))
      .map(f => {
        try {
          return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
        } catch {
          return null;
        }
      })
      .filter(Boolean);
  }

  const teoria    = loadDir('teoria');
  const problemas = loadDir('problemas');

  return NextResponse.json({ semana: semanaId, teoria, problemas });
}
