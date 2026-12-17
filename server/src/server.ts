import { Server } from 'http';
import app from './app';
import config from './app/config';

let server: Server;

const startServer = async (): Promise<void> => {
    try {
        server = app.listen(config.port, () => {
            console.log(`Server running at http://localhost:${config.port}`);
        });
    } catch (error) {
        console.error('Server startup failed:', error);
        process.exit(1);
    }
};

const shutdown = (signal: string): void => {
    console.log(`${signal} received. Shutting down...`);

    if (server) {
        server.close((error) => {
            if (error) {
                console.error('Server shutdown error:', error);
                process.exit(1);
            }

            console.log('Server closed successfully.');
            process.exit(0);
        });
    } else {
        process.exit(0);
    }
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
    process.exit(1);
});

process.on('unhandledRejection', (error) => {
    console.error('Unhandled Rejection:', error);
    shutdown('Unhandled Rejection');
});

startServer();
