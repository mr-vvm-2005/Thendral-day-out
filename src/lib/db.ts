import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { neon, NeonQueryFunction } from '@neondatabase/serverless';
import { Booking, Customer, SettingData, User } from './types';

const DB_PATH = path.resolve(process.cwd(), 'data', 'db.json');

export interface DatabaseSchema {
  users: User[];
  customers: Customer[];
  bookings: Booking[];
  settings: SettingData;
}

type SqlClient = NeonQueryFunction<false, false>;

// Password hashing with PBKDF2 (Secure cryptographic standard)
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, combinedHash: string): boolean {
  try {
    const [salt, originalHash] = combinedHash.split(':');
    if (!salt || !originalHash) return false;
    const testHash = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex');
    return crypto.timingSafeEqual(Buffer.from(testHash, 'hex'), Buffer.from(originalHash, 'hex'));
  } catch {
    return false;
  }
}

export const defaultSettings: SettingData = {
  business_name: 'THENDRAL DAY OUT',
  parent_brand: 'by THENDRAL GROUPS',
  tagline: 'Swim • Play • Celebrate • Make Memories',
  phone: '8778038383 / 7598611585',
  location: 'Near Panpoli Thaika Bus Stop, Panpoli, Tenkasi, Tamil Nadu',
  price: 3000,
  upi_id: '8778038383@upi',
  check_in_time: '09:00 AM',
  check_out_time: '06:00 PM',
  cancellation_policy:
    'Please contact the team directly at 8778038383 / 7598611585 for any cancellation or rescheduling requests. Cancellations are handled subject to administrative review.',
  rules_summary:
    'Venue is booked exclusively for full day. Outside prepared food permitted. Maintain pool safety and children supervision at all times.',
};

function getDatabaseUrl(): string | undefined {
  return (
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    process.env.DATABASE_URL_UNPOOLED ||
    process.env.POSTGRES_URL_NON_POOLING
  );
}

function getSqlClient(): SqlClient | null {
  const url = getDatabaseUrl();
  if (!url) return null;
  return neon(url);
}

function normalizeBookingAmounts(raw: {
  amount?: unknown;
  advance_amount?: unknown;
  paid_amount?: unknown;
  payment_status?: unknown;
}): {
  amount: number;
  advance_amount: number;
  paid_amount: number;
} {
  const amount = Number.isFinite(Number(raw.amount)) ? Math.max(0, Math.round(Number(raw.amount))) : 3000;
  const advance_amount =
    raw.advance_amount != null && Number.isFinite(Number(raw.advance_amount))
      ? Math.max(0, Math.round(Number(raw.advance_amount)))
      : 0;
  const paid_amount =
    raw.paid_amount != null && Number.isFinite(Number(raw.paid_amount))
      ? Math.max(0, Math.round(Number(raw.paid_amount)))
      : String(raw.payment_status) === 'PAID'
        ? amount
        : 0;
  return { amount, advance_amount, paid_amount };
}

function normalizeBookingRecord(raw: Booking): Booking {
  const amounts = normalizeBookingAmounts(raw);
  return {
    ...raw,
    ...amounts,
    notes: raw.notes ?? '',
  };
}

function getSeedData(): DatabaseSchema {
  if (fs.existsSync(DB_PATH)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8')) as Partial<DatabaseSchema>;
      return {
        users: Array.isArray(parsed.users) ? parsed.users : [],
        customers: Array.isArray(parsed.customers) ? parsed.customers : [],
        bookings: Array.isArray(parsed.bookings) ? parsed.bookings.map(normalizeBookingRecord) : [],
        settings: { ...defaultSettings, ...(parsed.settings || {}) },
      };
    } catch (err) {
      console.error('Failed to read seed db.json, falling back to default admin seed:', err);
    }
  }

  const now = new Date().toISOString();
  return {
    users: [
      {
        id: 'user_admin_1',
        username: 'thendraldayouttenkasi@gmail.com',
        email: 'thendraldayouttenkasi@gmail.com',
        password_hash: hashPassword('thendraldayout@tenkasi'),
        role: 'admin',
        created_at: now,
        updated_at: now,
      },
    ],
    customers: [],
    bookings: [],
    settings: defaultSettings,
  };
}

function mapUserRow(r: Record<string, unknown>): User {
  return {
    id: String(r.id),
    username: String(r.username),
    email: String(r.email),
    password_hash: String(r.password_hash),
    role: 'admin',
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  };
}

function mapCustomerRow(r: Record<string, unknown>): Customer {
  return {
    id: String(r.id),
    name: String(r.name),
    phone: String(r.phone),
    total_bookings: Number(r.total_bookings),
    total_spent: Number(r.total_spent),
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  };
}

function mapBookingRow(r: Record<string, unknown>): Booking {
  const { amount, advance_amount, paid_amount } = normalizeBookingAmounts({
    amount: r.amount,
    advance_amount: r.advance_amount,
    paid_amount: r.paid_amount,
    payment_status: r.payment_status,
  });

  return {
    id: String(r.id),
    booking_id: String(r.booking_id),
    customer_id: String(r.customer_id),
    customer_name: String(r.customer_name),
    customer_phone: String(r.customer_phone),
    booking_date: String(r.booking_date),
    booking_type: String(r.booking_type),
    amount,
    advance_amount,
    paid_amount,
    payment_status: String(r.payment_status) as Booking['payment_status'],
    payment_method: String(r.payment_method) as Booking['payment_method'],
    payment_reference: r.payment_reference ? String(r.payment_reference) : undefined,
    booking_status: String(r.booking_status) as Booking['booking_status'],
    notes: r.notes ? String(r.notes) : '',
    secure_token: String(r.secure_token),
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  };
}

function mapSettingsRow(r: Record<string, unknown>): SettingData {
  return {
    business_name: String(r.business_name),
    parent_brand: String(r.parent_brand),
    tagline: String(r.tagline),
    phone: String(r.phone),
    location: String(r.location),
    price: Number(r.price),
    upi_id: String(r.upi_id),
    check_in_time: String(r.check_in_time),
    check_out_time: String(r.check_out_time),
    cancellation_policy: String(r.cancellation_policy),
    rules_summary: String(r.rules_summary),
  };
}

let schemaReadyPromise: Promise<void> | null = null;

async function ensurePostgresReady(sql: SqlClient): Promise<void> {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          username TEXT NOT NULL UNIQUE,
          email TEXT NOT NULL UNIQUE,
          password_hash TEXT NOT NULL,
          role TEXT NOT NULL DEFAULT 'admin',
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS customers (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          phone TEXT NOT NULL UNIQUE,
          total_bookings INTEGER NOT NULL DEFAULT 0,
          total_spent INTEGER NOT NULL DEFAULT 0,
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS bookings (
          id TEXT PRIMARY KEY,
          booking_id TEXT NOT NULL UNIQUE,
          customer_id TEXT NOT NULL,
          customer_name TEXT NOT NULL,
          customer_phone TEXT NOT NULL,
          booking_date TEXT NOT NULL,
          booking_type TEXT NOT NULL,
          amount INTEGER NOT NULL,
          advance_amount INTEGER NOT NULL DEFAULT 0,
          paid_amount INTEGER NOT NULL DEFAULT 0,
          payment_status TEXT NOT NULL,
          payment_method TEXT NOT NULL,
          payment_reference TEXT,
          booking_status TEXT NOT NULL,
          notes TEXT,
          secure_token TEXT NOT NULL,
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )
      `;
      // Safe schema upgrade for existing databases created before advance_amount / paid_amount existed
      await sql`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS advance_amount INTEGER NOT NULL DEFAULT 0`;
      await sql`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS paid_amount INTEGER`;
      await sql`
        UPDATE bookings
        SET paid_amount = CASE WHEN payment_status = 'PAID' THEN amount ELSE 0 END
        WHERE paid_amount IS NULL
      `;
      await sql`ALTER TABLE bookings ALTER COLUMN paid_amount SET DEFAULT 0`;
      await sql`ALTER TABLE bookings ALTER COLUMN paid_amount SET NOT NULL`;

      await sql`
        CREATE INDEX IF NOT EXISTS idx_bookings_date_status ON bookings (booking_date, booking_status)
      `;
      // Partial unique index enforces at most one CONFIRMED booking per date at the DB level
      await sql`
        CREATE UNIQUE INDEX IF NOT EXISTS idx_bookings_one_confirmed_per_date
        ON bookings (booking_date)
        WHERE booking_status = 'CONFIRMED'
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS settings (
          id INTEGER PRIMARY KEY,
          business_name TEXT NOT NULL,
          parent_brand TEXT NOT NULL,
          tagline TEXT NOT NULL,
          phone TEXT NOT NULL,
          location TEXT NOT NULL,
          price INTEGER NOT NULL,
          upi_id TEXT NOT NULL,
          check_in_time TEXT NOT NULL,
          check_out_time TEXT NOT NULL,
          cancellation_policy TEXT NOT NULL,
          rules_summary TEXT NOT NULL
        )
      `;

      const existingSettings = await sql`SELECT id FROM settings WHERE id = 1`;
      const existingUsers = await sql`SELECT id FROM users LIMIT 1`;

      if (existingSettings.length === 0 || existingUsers.length === 0) {
        const seed = getSeedData();

        if (existingUsers.length === 0) {
          for (const u of seed.users) {
            await sql`
              INSERT INTO users (id, username, email, password_hash, role, created_at, updated_at)
              VALUES (${u.id}, ${u.username}, ${u.email}, ${u.password_hash}, ${u.role}, ${u.created_at}, ${u.updated_at})
              ON CONFLICT (id) DO NOTHING
            `;
          }
        }

        if (existingSettings.length === 0) {
          const s = seed.settings;
          await sql`
            INSERT INTO settings (
              id, business_name, parent_brand, tagline, phone, location, price,
              upi_id, check_in_time, check_out_time, cancellation_policy, rules_summary
            ) VALUES (
              1, ${s.business_name}, ${s.parent_brand}, ${s.tagline}, ${s.phone}, ${s.location},
              ${s.price}, ${s.upi_id}, ${s.check_in_time}, ${s.check_out_time},
              ${s.cancellation_policy}, ${s.rules_summary}
            )
            ON CONFLICT (id) DO NOTHING
          `;

          // First-time migration from bundled db.json when initializing empty Postgres DB
          const existingCustomers = await sql`SELECT id FROM customers LIMIT 1`;
          if (existingCustomers.length === 0) {
            for (const c of seed.customers) {
              await sql`
                INSERT INTO customers (id, name, phone, total_bookings, total_spent, created_at, updated_at)
                VALUES (${c.id}, ${c.name}, ${c.phone}, ${c.total_bookings}, ${c.total_spent}, ${c.created_at}, ${c.updated_at})
                ON CONFLICT (id) DO NOTHING
              `;
            }
          }

          const existingBookings = await sql`SELECT id FROM bookings LIMIT 1`;
          if (existingBookings.length === 0) {
            for (const b of seed.bookings) {
              await sql`
                INSERT INTO bookings (
                  id, booking_id, customer_id, customer_name, customer_phone, booking_date,
                  booking_type, amount, advance_amount, paid_amount, payment_status, payment_method, payment_reference,
                  booking_status, notes, secure_token, created_at, updated_at
                ) VALUES (
                  ${b.id}, ${b.booking_id}, ${b.customer_id}, ${b.customer_name}, ${b.customer_phone},
                  ${b.booking_date}, ${b.booking_type}, ${b.amount}, ${b.advance_amount}, ${b.paid_amount},
                  ${b.payment_status}, ${b.payment_method}, ${b.payment_reference ?? null}, ${b.booking_status},
                  ${b.notes ?? ''}, ${b.secure_token}, ${b.created_at}, ${b.updated_at}
                )
                ON CONFLICT (id) DO NOTHING
              `;
            }
          }
        }
      }
    })().catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }
  await schemaReadyPromise;
}

function readLocalJsonDb(): DatabaseSchema {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const initialDb = getSeedData();
    fs.writeFileSync(DB_PATH, JSON.stringify(initialDb, null, 2), 'utf-8');
    return initialDb;
  }
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  try {
    const parsed = JSON.parse(raw) as DatabaseSchema;
    return {
      ...parsed,
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings.map(normalizeBookingRecord) : [],
    };
  } catch (err) {
    console.error('Failed to parse database file, recovering:', err);
    return { users: [], customers: [], bookings: [], settings: defaultSettings };
  }
}

function writeLocalJsonDb(data: DatabaseSchema): void {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const tempPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tempPath, DB_PATH);
}

function recomputeLocalCustomerStats(db: DatabaseSchema, customerId: string, now: string): void {
  const customer = db.customers.find((c) => c.id === customerId);
  if (!customer) return;

  const confirmedBookings = db.bookings.filter(
    (b) => b.customer_id === customerId && b.booking_status === 'CONFIRMED'
  );
  customer.total_bookings = confirmedBookings.length;
  customer.total_spent = confirmedBookings.reduce((sum, b) => sum + (b.paid_amount || 0), 0);
  customer.updated_at = now;
}

async function recomputePostgresCustomerStats(sql: SqlClient, customerId: string, now: string): Promise<void> {
  await sql`
    UPDATE customers
    SET total_bookings = COALESCE((
          SELECT COUNT(*)::int FROM bookings
          WHERE customer_id = ${customerId} AND booking_status = 'CONFIRMED'
        ), 0),
        total_spent = COALESCE((
          SELECT SUM(paid_amount)::int FROM bookings
          WHERE customer_id = ${customerId} AND booking_status = 'CONFIRMED'
        ), 0),
        updated_at = ${now}
    WHERE id = ${customerId}
  `;
}

export async function readDb(): Promise<DatabaseSchema> {
  const sql = getSqlClient();
  if (!sql) {
    return readLocalJsonDb();
  }

  await ensurePostgresReady(sql);
  const [userRows, customerRows, bookingRows, settingsRows] = await Promise.all([
    sql`SELECT id, username, email, password_hash, role, created_at, updated_at FROM users`,
    sql`SELECT id, name, phone, total_bookings, total_spent, created_at, updated_at FROM customers`,
    sql`
      SELECT id, booking_id, customer_id, customer_name, customer_phone, booking_date,
             booking_type, amount, advance_amount, paid_amount, payment_status, payment_method, payment_reference,
             booking_status, notes, secure_token, created_at, updated_at
      FROM bookings
    `,
    sql`
      SELECT business_name, parent_brand, tagline, phone, location, price,
             upi_id, check_in_time, check_out_time, cancellation_policy, rules_summary
      FROM settings WHERE id = 1
    `,
  ]);

  return {
    users: userRows.map(mapUserRow),
    customers: customerRows.map(mapCustomerRow),
    bookings: bookingRows.map(mapBookingRow),
    settings: settingsRows[0] ? mapSettingsRow(settingsRows[0]) : defaultSettings,
  };
}

// Generate Booking ID: TDO-[YYMMDD]-[SEQUENCE] safely without colliding after deletions
export function generateBookingId(dateStr: string, existingBookings: Pick<Booking, 'booking_id'>[]): string {
  const parts = dateStr.split('-');
  const yymmdd = `${parts[0].slice(2)}${parts[1]}${parts[2]}`;
  const prefix = `TDO-${yymmdd}-`;

  let maxSeq = 0;
  for (const b of existingBookings) {
    if (b.booking_id && b.booking_id.startsWith(prefix)) {
      const seqNum = parseInt(b.booking_id.slice(prefix.length), 10);
      if (!Number.isNaN(seqNum) && seqNum > maxSeq) {
        maxSeq = seqNum;
      }
    }
  }
  const seqStr = String(maxSeq + 1).padStart(3, '0');
  return `${prefix}${seqStr}`;
}

// Check race-condition: Ensure no other active CONFIRMED booking exists for that date
export async function isDateAvailable(dateStr: string, excludeBookingId?: string): Promise<boolean> {
  const sql = getSqlClient();
  if (!sql) {
    const db = readLocalJsonDb();
    return !db.bookings.some(
      (b) =>
        b.booking_date === dateStr &&
        b.booking_status === 'CONFIRMED' &&
        (!excludeBookingId || b.id !== excludeBookingId)
    );
  }

  await ensurePostgresReady(sql);
  const rows = excludeBookingId
    ? await sql`
        SELECT 1 FROM bookings
        WHERE booking_date = ${dateStr}
          AND booking_status = 'CONFIRMED'
          AND id <> ${excludeBookingId}
        LIMIT 1
      `
    : await sql`
        SELECT 1 FROM bookings
        WHERE booking_date = ${dateStr}
          AND booking_status = 'CONFIRMED'
        LIMIT 1
      `;

  return rows.length === 0;
}

export async function findUserById(userId: string): Promise<User | null> {
  const sql = getSqlClient();
  if (!sql) {
    const db = readLocalJsonDb();
    return db.users.find((u) => u.id === userId) || null;
  }

  await ensurePostgresReady(sql);
  const rows = await sql`
    SELECT id, username, email, password_hash, role, created_at, updated_at
    FROM users WHERE id = ${userId} LIMIT 1
  `;
  return rows[0] ? mapUserRow(rows[0]) : null;
}

export async function findUserByLogin(identifier: string): Promise<User | null> {
  const cleanUser = identifier.trim().toLowerCase();
  const sql = getSqlClient();
  if (!sql) {
    const db = readLocalJsonDb();
    return (
      db.users.find(
        (u) => u.username.toLowerCase() === cleanUser || u.email.toLowerCase() === cleanUser
      ) || null
    );
  }

  await ensurePostgresReady(sql);
  const rows = await sql`
    SELECT id, username, email, password_hash, role, created_at, updated_at
    FROM users
    WHERE LOWER(username) = ${cleanUser} OR LOWER(email) = ${cleanUser}
    LIMIT 1
  `;
  return rows[0] ? mapUserRow(rows[0]) : null;
}

export async function findBookingByIdOrCode(idOrCode: string): Promise<Booking | null> {
  const trimmed = idOrCode.trim();
  const lower = trimmed.toLowerCase();
  const sql = getSqlClient();
  if (!sql) {
    const db = readLocalJsonDb();
    return (
      db.bookings.find(
        (b) => b.id === trimmed || b.booking_id.toLowerCase() === lower
      ) || null
    );
  }

  await ensurePostgresReady(sql);
  const rows = await sql`
    SELECT id, booking_id, customer_id, customer_name, customer_phone, booking_date,
           booking_type, amount, advance_amount, paid_amount, payment_status, payment_method, payment_reference,
           booking_status, notes, secure_token, created_at, updated_at
    FROM bookings
    WHERE id = ${trimmed} OR LOWER(booking_id) = ${lower}
    LIMIT 1
  `;
  return rows[0] ? mapBookingRow(rows[0]) : null;
}

export async function getSettingsRecord(): Promise<SettingData> {
  const sql = getSqlClient();
  if (!sql) {
    return readLocalJsonDb().settings;
  }
  await ensurePostgresReady(sql);
  const rows = await sql`
    SELECT business_name, parent_brand, tagline, phone, location, price,
           upi_id, check_in_time, check_out_time, cancellation_policy, rules_summary
    FROM settings WHERE id = 1 LIMIT 1
  `;
  return rows[0] ? mapSettingsRow(rows[0]) : defaultSettings;
}

export async function updateSettingsRecord(newSettings: Partial<SettingData>): Promise<SettingData> {
  const current = await getSettingsRecord();
  const updated: SettingData = {
    ...current,
    ...newSettings,
    business_name: 'THENDRAL DAY OUT',
    parent_brand: 'by THENDRAL GROUPS',
    price: 3000,
  };

  const sql = getSqlClient();
  if (!sql) {
    const db = readLocalJsonDb();
    db.settings = updated;
    writeLocalJsonDb(db);
    return updated;
  }

  await ensurePostgresReady(sql);
  await sql`
    UPDATE settings SET
      business_name = ${updated.business_name},
      parent_brand = ${updated.parent_brand},
      tagline = ${updated.tagline},
      phone = ${updated.phone},
      location = ${updated.location},
      price = ${updated.price},
      upi_id = ${updated.upi_id},
      check_in_time = ${updated.check_in_time},
      check_out_time = ${updated.check_out_time},
      cancellation_policy = ${updated.cancellation_policy},
      rules_summary = ${updated.rules_summary}
    WHERE id = 1
  `;
  return updated;
}

export interface CreateBookingInput {
  customer_name: string;
  customer_phone: string;
  booking_date: string;
  booking_type?: string;
  amount: number;
  advance_amount?: number;
  paid_amount?: number;
  payment_status: Booking['payment_status'];
  payment_method: Booking['payment_method'];
  payment_reference?: string;
  booking_status: Booking['booking_status'];
  notes?: string;
}

export type CreateBookingResult =
  | { status: 'conflict' }
  | { status: 'created'; booking: Booking };

export async function createBookingRecord(input: CreateBookingInput): Promise<CreateBookingResult> {
  const now = new Date().toISOString();
  const cleanName = input.customer_name.trim();
  const cleanPhone = input.customer_phone;
  const bookingType = input.booking_type || 'Private Full-Day Booking';
  const { amount, advance_amount, paid_amount } = normalizeBookingAmounts({
    amount: input.amount,
    advance_amount: input.advance_amount,
    paid_amount: input.paid_amount,
    payment_status: input.payment_status,
  });
  const secureToken = crypto.randomBytes(24).toString('hex');
  const bookingRowId = `bk_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

  const sql = getSqlClient();
  if (!sql) {
    const db = readLocalJsonDb();
    const taken = db.bookings.some(
      (b) => b.booking_date === input.booking_date && b.booking_status === 'CONFIRMED'
    );
    if (taken) return { status: 'conflict' };

    let customer = db.customers.find((c) => c.phone === cleanPhone);
    if (!customer) {
      customer = {
        id: `cust_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        name: cleanName,
        phone: cleanPhone,
        total_bookings: 0,
        total_spent: 0,
        created_at: now,
        updated_at: now,
      };
      db.customers.push(customer);
    } else {
      customer.name = cleanName;
      customer.updated_at = now;
    }

    const bookingId = generateBookingId(input.booking_date, db.bookings);
    const newBooking: Booking = {
      id: bookingRowId,
      booking_id: bookingId,
      customer_id: customer.id,
      customer_name: customer.name,
      customer_phone: customer.phone,
      booking_date: input.booking_date,
      booking_type: bookingType,
      amount,
      advance_amount,
      paid_amount,
      payment_status: input.payment_status,
      payment_method: input.payment_method,
      ...(input.payment_reference ? { payment_reference: input.payment_reference } : {}),
      booking_status: input.booking_status,
      notes: input.notes ? String(input.notes).trim() : '',
      secure_token: secureToken,
      created_at: now,
      updated_at: now,
    };

    db.bookings.push(newBooking);
    recomputeLocalCustomerStats(db, customer.id, now);
    writeLocalJsonDb(db);
    return { status: 'created', booking: newBooking };
  }

  await ensurePostgresReady(sql);

  const available = await isDateAvailable(input.booking_date);
  if (!available) {
    return { status: 'conflict' };
  }

  const parts = input.booking_date.split('-');
  const yymmdd = `${parts[0].slice(2)}${parts[1]}${parts[2]}`;
  const idPrefix = `TDO-${yymmdd}-`;

  const existingDayRows = await sql`
    SELECT booking_id FROM bookings WHERE booking_id LIKE ${idPrefix + '%'}
  `;
  const existingDayBookings = existingDayRows.map((r) => ({ booking_id: String(r.booking_id) }));
  const bookingId = generateBookingId(input.booking_date, existingDayBookings);

  const existingCustomerRows = await sql`
    SELECT id FROM customers WHERE phone = ${cleanPhone} LIMIT 1
  `;

  const customerId = existingCustomerRows[0]
    ? String(existingCustomerRows[0].id)
    : `cust_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

  try {
    await sql.transaction([
      existingCustomerRows.length > 0
        ? sql`
            UPDATE customers
            SET name = ${cleanName},
                updated_at = ${now}
            WHERE id = ${customerId}
          `
        : sql`
            INSERT INTO customers (id, name, phone, total_bookings, total_spent, created_at, updated_at)
            VALUES (${customerId}, ${cleanName}, ${cleanPhone}, 0, 0, ${now}, ${now})
          `,
      sql`
        INSERT INTO bookings (
          id, booking_id, customer_id, customer_name, customer_phone, booking_date,
          booking_type, amount, advance_amount, paid_amount, payment_status, payment_method, payment_reference,
          booking_status, notes, secure_token, created_at, updated_at
        ) VALUES (
          ${bookingRowId}, ${bookingId}, ${customerId}, ${cleanName}, ${cleanPhone},
          ${input.booking_date}, ${bookingType}, ${amount}, ${advance_amount}, ${paid_amount},
          ${input.payment_status}, ${input.payment_method}, ${input.payment_reference ?? null},
          ${input.booking_status}, ${input.notes ? String(input.notes).trim() : ''}, ${secureToken}, ${now}, ${now}
        )
      `,
    ]);
    await recomputePostgresCustomerStats(sql, customerId, now);
  } catch (err: unknown) {
    const pgErr = err as { code?: string; constraint?: string };
    if (pgErr?.code === '23505' && pgErr?.constraint?.includes('one_confirmed_per_date')) {
      return { status: 'conflict' };
    }
    throw err;
  }

  const newBooking: Booking = {
    id: bookingRowId,
    booking_id: bookingId,
    customer_id: customerId,
    customer_name: cleanName,
    customer_phone: cleanPhone,
    booking_date: input.booking_date,
    booking_type: bookingType,
    amount,
    advance_amount,
    paid_amount,
    payment_status: input.payment_status,
    payment_method: input.payment_method,
    ...(input.payment_reference ? { payment_reference: input.payment_reference } : {}),
    booking_status: input.booking_status,
    notes: input.notes ? String(input.notes).trim() : '',
    secure_token: secureToken,
    created_at: now,
    updated_at: now,
  };

  return { status: 'created', booking: newBooking };
}

export interface UpdateBookingInput {
  customer_name?: string;
  customer_phone?: string;
  booking_date?: string;
  amount?: number;
  advance_amount?: number;
  paid_amount?: number;
  payment_status?: Booking['payment_status'];
  payment_method?: Booking['payment_method'];
  payment_reference?: string;
  booking_status?: Booking['booking_status'];
  notes?: string;
}

export type UpdateBookingResult =
  | { status: 'not_found' }
  | { status: 'conflict' }
  | { status: 'updated'; booking: Booking };

export async function updateBookingById(
  idOrCode: string,
  input: UpdateBookingInput
): Promise<UpdateBookingResult> {
  const now = new Date().toISOString();
  const sql = getSqlClient();

  if (!sql) {
    const db = readLocalJsonDb();
    const index = db.bookings.findIndex(
      (b) => b.id === idOrCode || b.booking_id.toLowerCase() === idOrCode.toLowerCase()
    );
    if (index === -1) return { status: 'not_found' };

    const existing = db.bookings[index];
    const nextDate = input.booking_date ?? existing.booking_date;
    const nextStatus = input.booking_status ?? existing.booking_status;

    if (nextStatus === 'CONFIRMED') {
      const available = await isDateAvailable(nextDate, existing.id);
      if (!available) return { status: 'conflict' };
    }

    const nextAmount =
      input.amount !== undefined ? Math.max(0, Math.round(Number(input.amount))) : existing.amount;
    const nextAdvance =
      input.advance_amount !== undefined
        ? Math.max(0, Math.round(Number(input.advance_amount)))
        : existing.advance_amount;
    const nextPaid =
      input.paid_amount !== undefined
        ? Math.max(0, Math.round(Number(input.paid_amount)))
        : existing.paid_amount;

    const updated: Booking = {
      ...existing,
      customer_name: input.customer_name !== undefined ? input.customer_name.trim() : existing.customer_name,
      customer_phone: input.customer_phone !== undefined ? input.customer_phone : existing.customer_phone,
      booking_date: nextDate,
      amount: nextAmount,
      advance_amount: nextAdvance,
      paid_amount: nextPaid,
      payment_status: input.payment_status ?? existing.payment_status,
      payment_method: input.payment_method ?? existing.payment_method,
      payment_reference:
        input.payment_reference !== undefined
          ? input.payment_reference.trim() || undefined
          : existing.payment_reference,
      booking_status: nextStatus,
      notes: input.notes !== undefined ? input.notes.trim() : existing.notes,
      updated_at: now,
    };

    db.bookings[index] = updated;
    const customer = db.customers.find((c) => c.id === updated.customer_id);
    if (customer) {
      customer.name = updated.customer_name;
      customer.phone = updated.customer_phone;
    }
    recomputeLocalCustomerStats(db, updated.customer_id, now);
    writeLocalJsonDb(db);
    return { status: 'updated', booking: updated };
  }

  await ensurePostgresReady(sql);
  const existing = await findBookingByIdOrCode(idOrCode);
  if (!existing) return { status: 'not_found' };

  const nextDate = input.booking_date ?? existing.booking_date;
  const nextStatus = input.booking_status ?? existing.booking_status;

  if (nextStatus === 'CONFIRMED') {
    const available = await isDateAvailable(nextDate, existing.id);
    if (!available) return { status: 'conflict' };
  }

  const nextAmount =
    input.amount !== undefined ? Math.max(0, Math.round(Number(input.amount))) : existing.amount;
  const nextAdvance =
    input.advance_amount !== undefined
      ? Math.max(0, Math.round(Number(input.advance_amount)))
      : existing.advance_amount;
  const nextPaid =
    input.paid_amount !== undefined
      ? Math.max(0, Math.round(Number(input.paid_amount)))
      : existing.paid_amount;

  const updated: Booking = {
    ...existing,
    customer_name: input.customer_name !== undefined ? input.customer_name.trim() : existing.customer_name,
    customer_phone: input.customer_phone !== undefined ? input.customer_phone : existing.customer_phone,
    booking_date: nextDate,
    amount: nextAmount,
    advance_amount: nextAdvance,
    paid_amount: nextPaid,
    payment_status: input.payment_status ?? existing.payment_status,
    payment_method: input.payment_method ?? existing.payment_method,
    payment_reference:
      input.payment_reference !== undefined
        ? input.payment_reference.trim() || undefined
        : existing.payment_reference,
    booking_status: nextStatus,
    notes: input.notes !== undefined ? input.notes.trim() : existing.notes,
    updated_at: now,
  };

  try {
    await sql`
      UPDATE bookings
      SET customer_name = ${updated.customer_name},
          customer_phone = ${updated.customer_phone},
          booking_date = ${updated.booking_date},
          amount = ${updated.amount},
          advance_amount = ${updated.advance_amount},
          paid_amount = ${updated.paid_amount},
          payment_status = ${updated.payment_status},
          payment_method = ${updated.payment_method},
          payment_reference = ${updated.payment_reference ?? null},
          booking_status = ${updated.booking_status},
          notes = ${updated.notes ?? ''},
          updated_at = ${now}
      WHERE id = ${existing.id}
    `;
    await sql`
      UPDATE customers
      SET name = ${updated.customer_name},
          updated_at = ${now}
      WHERE id = ${existing.customer_id}
    `;
    await recomputePostgresCustomerStats(sql, existing.customer_id, now);
  } catch (err: unknown) {
    const pgErr = err as { code?: string; constraint?: string };
    if (pgErr?.code === '23505' && pgErr?.constraint?.includes('one_confirmed_per_date')) {
      return { status: 'conflict' };
    }
    throw err;
  }

  return { status: 'updated', booking: updated };
}

export async function deleteBookingById(idOrCode: string): Promise<Booking | null> {
  const now = new Date().toISOString();
  const sql = getSqlClient();

  if (!sql) {
    const db = readLocalJsonDb();
    const bookingIndex = db.bookings.findIndex(
      (b) => b.id === idOrCode || b.booking_id.toLowerCase() === idOrCode.toLowerCase()
    );
    if (bookingIndex === -1) return null;

    const [deletedBooking] = db.bookings.splice(bookingIndex, 1);

    if (deletedBooking.customer_id) {
      recomputeLocalCustomerStats(db, deletedBooking.customer_id, now);
    }

    writeLocalJsonDb(db);
    return deletedBooking;
  }

  await ensurePostgresReady(sql);
  const existing = await findBookingByIdOrCode(idOrCode);
  if (!existing) return null;

  await sql`DELETE FROM bookings WHERE id = ${existing.id}`;
  await recomputePostgresCustomerStats(sql, existing.customer_id, now);

  return existing;
}

export async function cancelBookingById(idOrCode: string): Promise<Booking | null> {
  const now = new Date().toISOString();
  const sql = getSqlClient();

  if (!sql) {
    const db = readLocalJsonDb();
    const booking = db.bookings.find(
      (b) => b.id === idOrCode || b.booking_id.toLowerCase() === idOrCode.toLowerCase()
    );
    if (!booking) return null;

    booking.booking_status = 'CANCELLED';
    booking.updated_at = now;
    recomputeLocalCustomerStats(db, booking.customer_id, now);
    writeLocalJsonDb(db);
    return booking;
  }

  await ensurePostgresReady(sql);
  const existing = await findBookingByIdOrCode(idOrCode);
  if (!existing) return null;

  await sql`
    UPDATE bookings
    SET booking_status = 'CANCELLED', updated_at = ${now}
    WHERE id = ${existing.id}
  `;
  await recomputePostgresCustomerStats(sql, existing.customer_id, now);

  return {
    ...existing,
    booking_status: 'CANCELLED',
    updated_at: now,
  };
}

export type ConfirmBookingResult =
  | { status: 'not_found' }
  | { status: 'conflict' }
  | { status: 'confirmed'; booking: Booking };

export async function confirmBookingById(
  idOrCode: string,
  paymentReference: string,
  overrides?: {
    amount?: number;
    advance_amount?: number;
    paid_amount?: number;
    payment_status?: Booking['payment_status'];
    payment_method?: Booking['payment_method'];
  }
): Promise<ConfirmBookingResult> {
  const now = new Date().toISOString();
  const sql = getSqlClient();

  if (!sql) {
    const db = readLocalJsonDb();
    const booking = db.bookings.find(
      (b) => b.id === idOrCode || b.booking_id.toLowerCase() === idOrCode.toLowerCase()
    );
    if (!booking) return { status: 'not_found' };

    const available = await isDateAvailable(booking.booking_date, booking.id);
    if (!available) return { status: 'conflict' };

    const nextAmount =
      overrides?.amount !== undefined ? Math.max(0, Math.round(Number(overrides.amount))) : booking.amount;
    const nextAdvance =
      overrides?.advance_amount !== undefined
        ? Math.max(0, Math.round(Number(overrides.advance_amount)))
        : booking.advance_amount;
    const nextPaid =
      overrides?.paid_amount !== undefined
        ? Math.max(0, Math.round(Number(overrides.paid_amount)))
        : booking.paid_amount > 0
          ? booking.paid_amount
          : nextAmount;
    const nextPayStatus: Booking['payment_status'] =
      overrides?.payment_status ??
      (nextPaid >= nextAmount && nextAmount > 0 ? 'PAID' : nextPaid > 0 ? 'PARTIAL' : 'PENDING');

    booking.booking_status = 'CONFIRMED';
    booking.amount = nextAmount;
    booking.advance_amount = nextAdvance;
    booking.paid_amount = nextPaid;
    booking.payment_status = nextPayStatus;
    if (overrides?.payment_method) booking.payment_method = overrides.payment_method;
    booking.payment_reference = paymentReference;
    booking.updated_at = now;

    recomputeLocalCustomerStats(db, booking.customer_id, now);
    writeLocalJsonDb(db);
    return { status: 'confirmed', booking };
  }

  await ensurePostgresReady(sql);
  const existing = await findBookingByIdOrCode(idOrCode);
  if (!existing) return { status: 'not_found' };

  const available = await isDateAvailable(existing.booking_date, existing.id);
  if (!available) return { status: 'conflict' };

  const nextAmount =
    overrides?.amount !== undefined ? Math.max(0, Math.round(Number(overrides.amount))) : existing.amount;
  const nextAdvance =
    overrides?.advance_amount !== undefined
      ? Math.max(0, Math.round(Number(overrides.advance_amount)))
      : existing.advance_amount;
  const nextPaid =
    overrides?.paid_amount !== undefined
      ? Math.max(0, Math.round(Number(overrides.paid_amount)))
      : existing.paid_amount > 0
        ? existing.paid_amount
        : nextAmount;
  const nextPayStatus: Booking['payment_status'] =
    overrides?.payment_status ??
    (nextPaid >= nextAmount && nextAmount > 0 ? 'PAID' : nextPaid > 0 ? 'PARTIAL' : 'PENDING');
  const nextPayMethod = overrides?.payment_method ?? existing.payment_method;

  try {
    await sql`
      UPDATE bookings
      SET booking_status = 'CONFIRMED',
          amount = ${nextAmount},
          advance_amount = ${nextAdvance},
          paid_amount = ${nextPaid},
          payment_status = ${nextPayStatus},
          payment_method = ${nextPayMethod},
          payment_reference = ${paymentReference},
          updated_at = ${now}
      WHERE id = ${existing.id}
    `;
    await recomputePostgresCustomerStats(sql, existing.customer_id, now);
  } catch (err: unknown) {
    const pgErr = err as { code?: string; constraint?: string };
    if (pgErr?.code === '23505' && pgErr?.constraint?.includes('one_confirmed_per_date')) {
      return { status: 'conflict' };
    }
    throw err;
  }

  return {
    status: 'confirmed',
    booking: {
      ...existing,
      booking_status: 'CONFIRMED',
      amount: nextAmount,
      advance_amount: nextAdvance,
      paid_amount: nextPaid,
      payment_status: nextPayStatus,
      payment_method: nextPayMethod,
      payment_reference: paymentReference,
      updated_at: now,
    },
  };
}

export async function resetAllBookingsAndCustomers(): Promise<{
  deletedBookings: number;
  deletedCustomers: number;
}> {
  const sql = getSqlClient();
  if (!sql) {
    const db = readLocalJsonDb();
    const deletedBookings = db.bookings ? db.bookings.length : 0;
    const deletedCustomers = db.customers ? db.customers.length : 0;
    db.bookings = [];
    db.customers = [];
    writeLocalJsonDb(db);
    return { deletedBookings, deletedCustomers };
  }

  await ensurePostgresReady(sql);
  const [bCountRows, cCountRows] = await Promise.all([
    sql`SELECT COUNT(*)::int AS cnt FROM bookings`,
    sql`SELECT COUNT(*)::int AS cnt FROM customers`,
  ]);

  const deletedBookings = Number(bCountRows[0]?.cnt || 0);
  const deletedCustomers = Number(cCountRows[0]?.cnt || 0);

  await sql.transaction([
    sql`DELETE FROM bookings`,
    sql`DELETE FROM customers`,
  ]);

  return { deletedBookings, deletedCustomers };
}
