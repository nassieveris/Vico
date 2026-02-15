<script>
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';

  let message = 'Cargando...';
  let dbStatus = 'Verificando...';
  let isOnline = true;
  let canInstall = false;
  let deferredPrompt = null;

  onMount(async () => {
    // Check online status
    isOnline = navigator.onLine;
    window.addEventListener('online', () => isOnline = true);
    window.addEventListener('offline', () => isOnline = false);

    // PWA install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      canInstall = true;
    });

    window.addEventListener('appinstalled', () => {
      canInstall = false;
      deferredPrompt = null;
    });

    // Fetch API health
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://api.vico.local:8000';
      const response = await fetch(`${apiUrl}/api/health`);
      const data = await response.json();
      message = data.message;
      dbStatus = data.database;
    } catch (error) {
      message = 'Error conectando al backend';
      dbStatus = 'No disponible';
    }
  });

  async function installApp() {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      canInstall = false;
    }
    deferredPrompt = null;
  }
</script>

<svelte:head>
  <title>Vico App - PWA</title>
  <meta name="description" content="Vico - Progressive Web Application">
  <meta name="theme-color" content="#ff3e00">
</svelte:head>

<main>
  <div class="hero">
    <h1>🚀 Vico App</h1>
    <p class="subtitle">SvelteKit + Fastify + PostgreSQL</p>

    <div class="badges">
      <span class="badge pwa">PWA Ready</span>
      <span class="badge" class:online={isOnline} class:offline={!isOnline}>
        {isOnline ? '🟢 Online' : '🔴 Offline'}
      </span>
    </div>

    {#if canInstall}
      <button class="install-btn" on:click={installApp}>
        📲 Instalar App
      </button>
    {/if}

    <div class="status-cards">
      <div class="card">
        <h3>🎨 Frontend</h3>
        <p class="status success">SvelteKit + Vite</p>
      </div>

      <div class="card">
        <h3>⚡ Backend</h3>
        <p class="status" class:success={message !== 'Cargando...' && message !== 'Error conectando al backend'}>
          {message}
        </p>
      </div>

      <div class="card">
        <h3>🐘 Database</h3>
        <p class="status" class:success={dbStatus === 'connected'}>
          {dbStatus}
        </p>
      </div>
    </div>

    <div class="features">
      <h2>✨ Características PWA</h2>
      <ul>
        <li>📱 Instalable en móvil y escritorio</li>
        <li>🔄 Actualizaciones automáticas</li>
        <li>📴 Soporte offline</li>
        <li>⚡ Carga instantánea</li>
        <li>🔔 Notificaciones push (próximamente)</li>
      </ul>
    </div>
  </div>
</main>

<style>
  main {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  .hero {
    text-align: center;
    padding: 2rem;
    max-width: 800px;
  }

  h1 {
    font-size: 3rem;
    margin-bottom: 0.5rem;
    color: #ff3e00;
  }

  .subtitle {
    font-size: 1.2rem;
    color: #666;
    margin-bottom: 1rem;
  }

  .badges {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-bottom: 1.5rem;
  }

  .badge {
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
  }

  .badge.pwa {
    background: linear-gradient(135deg, #ff3e00, #ff6b35);
    color: white;
  }

  .badge.online {
    background: #dcfce7;
    color: #16a34a;
  }

  .badge.offline {
    background: #fee2e2;
    color: #dc2626;
  }

  .install-btn {
    background: linear-gradient(135deg, #ff3e00, #ff6b35);
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    margin-bottom: 2rem;
    transition: transform 0.2s, box-shadow 0.2s;
  }

  .install-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(255, 62, 0, 0.4);
  }

  .status-cards {
    display: flex;
    gap: 1.5rem;
    flex-wrap: wrap;
    justify-content: center;
    margin-bottom: 2rem;
  }

  .card {
    background: white;
    border-radius: 12px;
    padding: 1.5rem 2rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    min-width: 180px;
  }

  .card h3 {
    margin-bottom: 0.5rem;
    font-size: 1.1rem;
  }

  .status {
    padding: 0.5rem 1rem;
    border-radius: 20px;
    background: #fee2e2;
    color: #dc2626;
    font-weight: 500;
    font-size: 14px;
  }

  .status.success {
    background: #dcfce7;
    color: #16a34a;
  }

  .features {
    background: white;
    border-radius: 12px;
    padding: 2rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    text-align: left;
  }

  .features h2 {
    font-size: 1.3rem;
    margin-bottom: 1rem;
    color: #333;
  }

  .features ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .features li {
    padding: 8px 0;
    font-size: 15px;
    color: #555;
  }

  @media (max-width: 600px) {
    h1 {
      font-size: 2rem;
    }

    .status-cards {
      flex-direction: column;
    }

    .card {
      min-width: auto;
      width: 100%;
    }
  }
</style>
