/**
 * How a campaign's wait names what it found. The wait writes these, and the
 * report scripts read them back.
 */

/** The annotation on a test whose campaign ended well, later than expected. */
export const SLOW_RUN = 'slow run';

/** The start of the error when the suite stopped before the campaign ended. */
export const NOT_FINISHED = 'Not finished';
