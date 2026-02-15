import Fastify from 'fastify';
import cors from '@fastify/cors';
import postgres from '@fastify/postgres';

const fastify = Fastify({
  logger: true
});

// Registrar CORS
await fastify.register(cors, {
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://vico.local:8000', 'http://localhost:8000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE']
});

// Registrar PostgreSQL
await fastify.register(postgres, {
  connectionString: process.env.DATABASE_URL || 'postgresql://vico:vico123@localhost:5432/vico_db'
});

// Ruta raíz
fastify.get('/', async (request, reply) => {
  return { api: 'Vico API', version: '1.0.0', status: 'running' };
});

// Ruta de health check
fastify.get('/api/health', async (request, reply) => {
  try {
    const client = await fastify.pg.connect();
    await client.query('SELECT 1');
    client.release();

    return {
      status: 'ok',
      message: 'Fastify running',
      database: 'connected',
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    fastify.log.error(error);
    return {
      status: 'error',
      message: 'Fastify running',
      database: 'disconnected',
      error: error.message
    };
  }
});

// Ruta de ejemplo - Listar usuarios
fastify.get('/api/users', async (request, reply) => {
  const client = await fastify.pg.connect();
  try {
    const { rows } = await client.query('SELECT * FROM users ORDER BY created_at DESC');
    return { users: rows };
  } finally {
    client.release();
  }
});

// Ruta de ejemplo - Crear usuario
fastify.post('/api/users', async (request, reply) => {
  const { name, email } = request.body;
  const client = await fastify.pg.connect();
  try {
    const { rows } = await client.query(
      'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
      [name, email]
    );
    reply.code(201);
    return { user: rows[0] };
  } finally {
    client.release();
  }
});

// Iniciar servidor
const start = async () => {
  try {
    const port = process.env.PORT || 3000;
    await fastify.listen({ port, host: '0.0.0.0' });
    console.log(`🚀 Server running at http://localhost:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
