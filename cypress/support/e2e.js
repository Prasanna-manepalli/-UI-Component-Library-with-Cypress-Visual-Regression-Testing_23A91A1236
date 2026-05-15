// Import commands.js for Cypress command compatibility
import './commands';

// Add cypress-image-snapshot command
import { addMatchImageSnapshotCommand } from 'cypress-image-snapshot/command';

addMatchImageSnapshotCommand({
  failureThreshold: 0.03, // threshold for entire image (3%)
  failureThresholdType: 'percent', // percent of image pixels
  customDiffConfig: { threshold: 0.1 }, // threshold for individual pixels
  capture: 'viewport', // capture viewport in screenshot
});
