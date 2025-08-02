export default {
  default: {
    import: ['features/step_definitions/**/*.js'],
    format: ['@cucumber/pretty-formatter'],
    paths: ['features/**/*.feature'],
    worldParameters: {
      baseUrl: 'http://localhost:5173'
    }
  }
};