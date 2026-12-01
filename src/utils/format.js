// Display helpers. These only shape data for the UI — they never change what
// is sent to the API.

const toNumber = value => {
  const n = typeof value === 'string' ? parseFloat(value) : value;
  return Number.isFinite(n) ? n : 0;
};

export const formatPKR = value =>
  `Rs ${Math.round(toNumber(value)).toLocaleString('en-PK')}`;

export const formatUnit = unit => {
  if (!unit) return 'kg';
  return String(unit).trim();
};

export const formatWeight = (value, unit) =>
  `${toNumber(value)} ${formatUnit(unit)}`;

// Urdu names arrive both as "سورمائی" and "(سورمائی)". Normalise to bare text.
export const cleanUrdu = text =>
  text ? String(text).replace(/[()]/g, '').trim() : '';

// Availability is only shown when the API actually says something about it.
export const isOutOfStock = item =>
  item?.inStock === false ||
  item?.isAvailable === false ||
  item?.stock === 0 ||
  item?.availability === 'out_of_stock';

export const hasRating = item =>
  Number.isFinite(toNumber(item?.rating)) && toNumber(item?.rating) > 0;

// Cart items come from cart/getItemByUserId. Their exact shape is not
// documented in the app, so read the likely field names defensively.
export const normalizeCartItem = (raw, index) => {
  const product = raw?.product || raw?.Product || {};
  const weight = toNumber(raw?.weight ?? raw?.quantity ?? 1);
  const price = toNumber(raw?.price ?? product.price);
  const lineTotal = toNumber(
    raw?.subtotal ?? raw?.subTotal ?? raw?.totalPrice ?? raw?.total ?? price * weight,
  );
  return {
    key: String(raw?.id ?? raw?.cartId ?? `${raw?.productId ?? product.id}-${index}`),
    productId: raw?.productId ?? product.id,
    name: raw?.name ?? raw?.productName ?? product.name ?? 'Seafood item',
    urduName: cleanUrdu(raw?.urduName ?? product.urduName),
    image: raw?.productImage ?? raw?.image ?? product.productImage,
    unit: formatUnit(raw?.unit ?? product.unit),
    weight,
    price,
    lineTotal,
    isLiveCutting: raw?.isLiveCutting === 1 || raw?.isLiveCutting === true,
  };
};

export const initialsOf = name => {
  if (!name) return '';
  return String(name)
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0].toUpperCase())
    .join('');
};

export const parseUser = user => {
  if (!user) return null;
  if (typeof user === 'string') {
    try {
      return JSON.parse(user);
    } catch (e) {
      return null;
    }
  }
  return user;
};

export const displayPhone = phone => {
  if (!phone) return '';
  const digits = String(phone).replace(/\D/g, '');
  if (digits.startsWith('92') && digits.length === 12) {
    return `+92 ${digits.slice(2, 5)} ${digits.slice(5)}`;
  }
  return `+${digits}`;
};
