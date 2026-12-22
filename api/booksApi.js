import axios from 'axios';

const SITE_SUBDOMAIN = 'effortless-caramel-31eade';
const NETLIFY_URL = 'https://' + SITE_SUBDOMAIN + '.netlify.app';

const apiClient = axios.create({
  baseURL: NETLIFY_URL,
  timeout: 10000,
});

export async function searchRemoteBooks(genre = 'Все') {
  const response = await apiClient.get('/books.json');
  const list = Array.isArray(response.data) ? response.data : [];

  const filtered =
    genre === 'Все'
      ? list
      : list.filter((item) => item.genre === genre);

  return filtered.map((item) => {
    const hasValidImage =
      typeof item.coverUrl === 'string' &&
      /\.(jpg|jpeg|png|webp)(\?.*)?$/i.test(item.coverUrl);

    return {
      ...item,
      isRemote: true,
      image: hasValidImage ? { uri: item.coverUrl } : null,
      ownerContact: {
        fullName: item.owner,
        phone: item.phone || '',
        email: item.email || '',
        preferredChannel: item.phone ? 'phone' : 'email',
      },
      address: {
        city: item.city,
        district: 'Центральный',
        street: 'Передача по договорённости',
        postalCode: '',
      },
      coordinates: {
        latitude: 55.7558,
        longitude: 37.6173,
      },
      statusHistory: [
        {
          status: item.status || 'available',
          changedAt: new Date().toISOString(),
          changedBy: 'KnigoPoisk Netlify API',
        },
      ],
      photos: hasValidImage
        ? [{ id: `${item.id}-photo`, label: 'Обложка', uri: item.coverUrl, isPrimary: true }]
        : [],
    };
  });
}
