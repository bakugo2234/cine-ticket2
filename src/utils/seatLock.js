const redis = require('../config/redis');

const LOCK_TTL = 5 * 60; // 5 minutes in seconds

const seatLockService = {
  /**
   * Generate unique lock key: showtimeId:seatLabel
   */
  getLockKey: (showtimeId, seatLabel) => `seatlock:${showtimeId}:${seatLabel}`,

  /**
   * Try to lock a seat (Atomic)
   * @returns {Promise<{success: boolean, expiresIn: number, message?: string}>}
   */
  lockSeat: async (showtimeId, seatLabel, userId) => {
    const key = seatLockService.getLockKey(showtimeId, seatLabel);
    const lockData = JSON.stringify({
      userId,
      lockedAt: new Date().toISOString(),
      showtimeId,
      seatLabel
    });

    // SET NX EX → Atomic + TTL
    const result = await redis.set(key, lockData, 'NX', 'EX', LOCK_TTL);

    if (result === 'OK') {
      return {
        success: true,
        expiresIn: LOCK_TTL,
        message: 'Seat locked successfully for 5 minutes'
      };
    }

    // Check who holds the lock
    const existingLock = await redis.get(key);
    let owner = 'another user';
    if (existingLock) {
      try {
        const data = JSON.parse(existingLock);
        owner = data.userId;
      } catch (e) {}
    }

    return {
      success: false,
      message: `Seat is already locked by ${owner}`
    };
  },

  /**
   * Release seat lock (after booking or cancel)
   */
  releaseSeat: async (showtimeId, seatLabel) => {
    const key = seatLockService.getLockKey(showtimeId, seatLabel);
    await redis.del(key);
    return true;
  },

  /**
   * Check if seat is locked
   */
  isLocked: async (showtimeId, seatLabel) => {
    const key = seatLockService.getLockKey(showtimeId, seatLabel);
    const data = await redis.get(key);
    return !!data;
  },

  /**
   * Get remaining lock time (in seconds)
   */
  getRemainingTime: async (showtimeId, seatLabel) => {
    const key = seatLockService.getLockKey(showtimeId, seatLabel);
    return await redis.ttl(key);
  }
};

module.exports = seatLockService;