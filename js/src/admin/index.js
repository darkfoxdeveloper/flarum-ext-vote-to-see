import app from 'flarum/admin/app';
import SettingsPage from './components/SettingsPage';

app.initializers.add('darkfoxdeveloper-flarum-ext-vote-to-see', (app) => {
  app.extensionData.for('darkfoxdeveloper-flarum-ext-vote-to-see').registerPage(SettingsPage);
});
