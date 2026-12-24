import axios from 'axios';
import { restoreBookImage } from '../store/mockBooks';

const PROJECT_REF = 'ampgrwalhfkqsejdppcn';
const SUPABASE_REST_URL = 'https://' + PROJECT_REF + '.supabase.co/rest/v1';
const SUPABASE_KEY = 'sb_publishable_lJ_OVa5qMB2twrb8teNC-w_XCTmMbRS';

const dbClient = axios.create({
  baseURL: SUPABASE_REST_URL,
  timeout: 12000,
  headers: {
    apikey: SUPABASE_KEY,
    'Content-Type': 'application/json',
  },
});

function formatError(err, fallback) {
  const serverMsg =
    err.response?.data?.message ||
    err.response?.data?.hint ||
    err.response?.data?.error;
  if (serverMsg) return serverMsg;
  if (err.code === 'ECONNABORTED' || err.message === 'Network Error') {
    return 'Нет связи с сервером Supabase';
  }
  return err.message || fallback;
}

function mapRowToBook(row) {
  const hasUri = typeof row.cover_url === 'string' && row.cover_url.trim().length > 0;
  const imageSource = hasUri ? { uri: row.cover_url.trim() } : null;

  const baseBook = {
    id: row.id,
    coverKey: row.cover_key || '',
    title: row.title || 'Без названия',
    author: row.author || 'Автор не указан',
    genre: row.genre || 'Классика',
    description: row.description || '',
    status: row.status || 'available',
    priority: row.priority || 'normal',
    ownerId: row.owner_id || null,
    owner: row.owner_name || 'Пользователь',
    city: row.city || 'Москва',
    phone: row.phone || '',
    email: row.email || '',
    image: imageSource,
    statusHistory: Array.isArray(row.status_history) ? row.status_history : [],
  };

  return restoreBookImage(baseBook);
}

// --- CRUD для книг (Supabase Cloud PostgreSQL) ---

export async function fetchBooksFromDB() {
  const response = await dbClient.get('/books', {
    params: { select: '*', order: 'id.desc' },
  });
  const rows = Array.isArray(response.data) ? response.data : [];
  return rows.map(mapRowToBook);
}

export async function createBookInDB(bookData) {
  const now = new Date().toISOString();
  const status = bookData.status || 'available';
  const ownerName = (bookData.owner || 'Александр').trim();

  const payload = {
    title: bookData.title.trim(),
    author: bookData.author.trim(),
    genre: bookData.genre,
    description: (bookData.description || '').trim(),
    status,
    priority: bookData.priority || 'normal',
    owner_id: bookData.ownerId || null,
    owner_name: ownerName,
    city: (bookData.city || 'Москва').trim(),
    phone: bookData.phone || '',
    email: bookData.email || '',
    cover_url: bookData.image?.uri || null,
    cover_key: bookData.coverKey || null,
    status_history: [{ status, changedAt: now, changedBy: ownerName }],
  };

  const response = await dbClient.post('/books', payload, {
    headers: { Prefer: 'return=representation' },
  });

  const created = Array.isArray(response.data) ? response.data[0] : response.data;
  return mapRowToBook(created);
}

export async function updateBookInDB(bookId, updates, currentHistory = [], changedBy = 'Пользователь') {
  const nextHistory = updates.status
    ? [...currentHistory, { status: updates.status, changedAt: new Date().toISOString(), changedBy }]
    : currentHistory;

  const response = await dbClient.patch(
    '/books',
    { ...updates, status_history: nextHistory },
    {
      params: { id: `eq.${bookId}` },
      headers: { Prefer: 'return=representation' },
    }
  );

  const updated = Array.isArray(response.data) ? response.data[0] : response.data;
  return updated ? mapRowToBook(updated) : null;
}

export async function deleteBookFromDB(bookId) {
  await dbClient.delete('/books', { params: { id: `eq.${bookId}` } });
}

// --- CRUD для пользователей (Supabase Cloud PostgreSQL) ---

export async function registerUserInDB({ name, contact, password, city }) {
  try {
    const cleanContact = contact.trim();

    const existing = await dbClient.get('/users', {
      params: { contact: `eq.${cleanContact}`, select: 'id' },
    });

    if (Array.isArray(existing.data) && existing.data.length > 0) {
      throw new Error('Пользователь с таким телефоном или почтой уже зарегистрирован');
    }

    const response = await dbClient.post(
      '/users',
      {
        name: name.trim(),
        contact: cleanContact,
        password,
        city: city.trim(),
      },
      { headers: { Prefer: 'return=representation' } }
    );

    const created = Array.isArray(response.data) ? response.data[0] : response.data;
    const { password: _, ...publicUser } = created;
    return publicUser;
  } catch (err) {
    throw new Error(formatError(err, 'Ошибка регистрации'));
  }
}

export async function loginUserInDB(contact, password) {
  try {
    const cleanContact = contact.trim();

    const response = await dbClient.get('/users', {
      params: {
        contact: `eq.${cleanContact}`,
        password: `eq.${password}`,
        select: 'id,name,contact,city,created_at',
      },
    });

    const found = Array.isArray(response.data) ? response.data[0] : null;
    if (!found) {
      throw new Error('Неверный телефон/почта или пароль');
    }

    return found;
  } catch (err) {
    throw new Error(formatError(err, 'Ошибка входа'));
  }
}

export async function updateUserInDB(userId, patch) {
  const response = await dbClient.patch('/users', patch, {
    params: { id: `eq.${userId}` },
    headers: { Prefer: 'return=representation' },
  });

  const updated = Array.isArray(response.data) ? response.data[0] : response.data;
  if (!updated) return null;
  const { password: _, ...publicUser } = updated;
  return publicUser;
}
