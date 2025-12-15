import app from 'flarum/admin/app';
import SettingsPage from './components/SettingsPage';

app.initializers.add('darkfox-flarum-ext-vote-to-see', (app) => {
  app.extensionData.for('darkfox-flarum-ext-vote-to-see').registerPage(SettingsPage);
});
