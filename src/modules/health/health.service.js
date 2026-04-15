// Business logic layer (Service)
const healthService = {
  checkHealth: () => {
    return {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV,
      mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
    };
  }
};

module.exports = healthService;