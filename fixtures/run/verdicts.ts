/**
 * Labels for the result of waiting for a campaign. The wait writes them and the report scripts read
 * them.
 */

/** Annotation on a test whose campaign succeeded but took longer than expected. */
export const SLOW_RUN = 'slow run';

/** Start of the error message when the suite stopped waiting before the campaign ended. */
export const NOT_FINISHED = 'Not finished';
