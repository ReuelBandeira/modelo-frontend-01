import federation from '@originjs/vite-plugin-federation';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import mkcert from 'vite-plugin-mkcert';

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      ...(command === 'serve' ? [mkcert()] : []),
      federation({
        name: 'crono_analysis',
        filename: 'remoteEntry.js',
        exposes: {
          './App': './src/App.tsx',
          './i18n': './src/i18n.ts',
          './hooks/useSwitchLanguageHook':
            './src/hooks/useSwitchLanguageHook.ts',
        },
        remotes: {
          'core-frontend': env.VITE_HUB_URL ?? '',
        },
        shared: ['react', 'react-dom', 'react-router-dom', 'react-konva', 'keycloak-js'],
      }),
    ],
    build: {
      target: 'es2022',
      minify: true,
      cssCodeSplit: true,
    },
    server: {
      host: env.VITE_DEV_HOST || 'timeAndMotion-local.nexusmulti.com',
      port: env.VITE_CRONO_PORT ? parseInt(env.VITE_CRONO_PORT, 10) : 5173,
      cors: true,
      headers: {
        'Access-Control-Allow-Origin': env.VITE_HUB_HOST,
        'Access-Control-Allow-Methods': 'GET,OPTIONS,POST,PUT,PATCH,DELETE',
        'Access-Control-Allow-Headers': '*',
      },
      https: command === 'serve' ? {} : undefined,
      open: true,
      watch: {
        usePolling: true,
      },
      hmr: {
        host: 'timeandmotion-local.nexusmulti.com',
        port: env.VITE_CRONO_PORT ? parseInt(env.VITE_CRONO_PORT, 10) : 5173,
        protocol: 'wss',
      },
    },
    preview: {
      port: env.VITE_CRONO_PORT ? parseInt(env.VITE_CRONO_PORT) : 5173,
    },
    define: {
      'process.env': JSON.stringify(env),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@types': path.resolve(__dirname, './src/@types'),
        '@enums': path.resolve(__dirname, './src/enums'),
        '@assets': path.resolve(__dirname, './src/assets'),
        '@components': path.resolve(__dirname, './src/components'),
        '@layouts': path.resolve(__dirname, './src/layouts'),
        '@lib': path.resolve(__dirname, './src/lib'),
        '@pages': path.resolve(__dirname, './src/pages'),
        '@features': path.resolve(__dirname, './src/features'),
        '@services': path.resolve(__dirname, './src/services'),
        '@store': path.resolve(__dirname, './src/store'),
      },
    },
    optimizeDeps: {
      include: ['bignumber.js'],
    },
    test: {
      globals: true,
      environment: 'happy-dom',
      setupFiles: './src/setupTests.ts',
      css: true,
      coverage: {
        provider: 'v8',
        reporter: ['cobertura', 'lcov', 'html'],
        include: ['src/**/*.{ts,tsx}'],
        reportOnFailure: true,

        // include: ['src/**/*.spec.ts', 'src/**/*.spec.tsx'],
        exclude: [
          // ...configDefaults.exclude,
          '**/*.d.ts',
          '**/test/**',
          '**/mocks/**',
          '**/setupTests.ts',
          '**/vite.config.ts',
          '.next/**',
          '**/node_modules/**',
          'pages/_document.tsx',
          'src/pages/**',
          'src/assets/**',
          'src/styles/**',
          'src/*.tsx',
          'src/test-utils/**',
          'src/*.ts',
          'src/contexts/**',
          'src/pages/_document.tsx',
          'src/pages/_app.tsx',
          '**/next.config.js',
          '**/postcss.config.js',
          'src/features/**/types/**',
          'src/features/**/enums/**',
          'src/features/**/constants/**',
          'src/features/**/hooks/**',
          'src/features/**/hooks/**',
          'src/features/Collections/**',
          'src/features/Requests/**',
          'src/features/**/**/**/**/**/header',
          'src/hooks/calcs/**',
          '**/*styles.ts',
          '**/interfaces/**',
          '**mocks**',
          'src/enums/**/**',
          '**enums**',
          'src/locales**',
          'src/components/Alerts/**',
          'src/components/Charts/**',
          'src/components/Dialog/**',
          'src/components/EmptyState/**',
          'src/components/Header/**',
          'src/components/Table/**',
          'src/components/SummaryCard/CardStudy.tsx',
          'src/components/ui/AccordionButton/**',
          'src/components/ui/index.tsx',
          'src/components**/**.old.tsx',
          'src/services/Report/index.tsx',
          'src/features/**',
        ],
      },
    },
  };
});

 
