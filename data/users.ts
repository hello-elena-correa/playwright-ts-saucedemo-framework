const PASSWORD = process.env.PASSWORD!;

export const USERS = {
  standard: {
    username: 'standard_user',
    password: PASSWORD
  },
  locked_out: {
    username: 'locked_out_user',
    password: PASSWORD
  },
  problem: {
    username: 'problem_user',
    password: PASSWORD
  },
  perf_glitch: {
    username: 'performance_glitch_user',
    password: PASSWORD
  },
  error: {
    username: 'error_user',
    password: PASSWORD
  },
  visual: {
    username: 'visual_user',
    password: PASSWORD
  },
};