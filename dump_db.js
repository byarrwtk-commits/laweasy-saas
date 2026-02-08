const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

// Parse .env.local
const envPath = path.join(__dirname, '.env.local');
let env = {};
if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    envContent.split('\n').forEach(line => {
        const [key, value] = line.split('=');
        if (key && value) {
            env[key.trim()] = value.trim();
        }
    });
}

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
// Try to get service role key, fallback to anon key (which might not work for all data due to RLS)
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_SERVICE_ROLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase credentials. Please set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local');
    process.exit(1);
}

console.log('Using Supabase URL:', supabaseUrl);
console.log('Using Key starting with:', supabaseKey.substring(0, 5) + '...');
try {
    const payload = JSON.parse(atob(supabaseKey.split('.')[1]));
    console.log('Key Role:', payload.role);
} catch (e) {
    console.log('Could not decode key role');
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function dump() {
    console.log('Fetching documents...');
    const { data: documents, error } = await supabase
        .from('documents')
        .select('*');

    if (error) {
        console.error('Error fetching documents:', error);
        process.exit(1);
    }

    console.log(`Found ${documents.length} documents.`);

    if (documents.length === 0) {
        console.warn('Warning: No documents found. This might be due to RLS policies if you are using the ANON key instead of SERVICE_ROLE_KEY.');
    }

    let sql = `-- Database Dump for documents table\n`;
    sql += `-- Generated at ${new Date().toISOString()}\n\n`;

    // Create table syntax for MySQL
    // Note: Adjusting types for MySQL compatibility
    sql += `CREATE TABLE IF NOT EXISTS documents (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  prompt TEXT,
  content TEXT,
  pdf_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);\n\n`;

    if (documents && documents.length > 0) {
        sql += `INSERT INTO documents (id, user_id, type, title, prompt, content, pdf_url, created_at, updated_at) VALUES\n`;
        const values = documents.map(doc => {
            // Helper to handle dates and nulls
            const formatDate = (d) => d ? `'${new Date(d).toISOString().slice(0, 19).replace('T', ' ')}'` : 'NULL';

            return `(${escape(doc.id)}, ${escape(doc.user_id)}, ${escape(doc.type)}, ${escape(doc.title)}, ${escape(doc.prompt)}, ${escape(doc.content)}, ${escape(doc.pdf_url)}, ${formatDate(doc.created_at)}, ${formatDate(doc.updated_at)})`;
        });
        sql += values.join(',\n') + ';\n';
    }

    fs.writeFileSync('dump.sql', sql);
    console.log('Dump created at dump.sql');
}

function escape(val) {
    if (val === null || val === undefined) return 'NULL';
    // simple escape for SQL strings
    return "'" + String(val).replace(/'/g, "''").replace(/\\/g, "\\\\") + "'";
}

dump();
