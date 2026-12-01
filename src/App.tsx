import { useEffect } from 'react';
import { Layout } from './components/Layout';
import { useRoute } from './lib/router';
import { actions } from './lib/store';
import { getFile } from './data';
import { STAGES } from './lib/progress';
import Dashboard from './pages/Dashboard';
import FilePage from './pages/FilePage';
import Comparison from './pages/Comparison';
import ExamSimulator from './pages/ExamSimulator';
import Flashcards from './pages/Flashcards';
import QuickReview from './pages/QuickReview';
import Mistakes from './pages/Mistakes';
import AudioLectures from './pages/AudioLectures';

const LABELS: Record<string, string> = {
  audio: 'المكتبة الصوتية',
  compare: 'المقارنات القانونية',
  exam: 'محاكاة الامتحان',
  flashcards: 'البطاقات التعليمية',
  review: 'المراجعة السريعة',
  mistakes: 'أخطائي للمراجعة',
};

export default function App() {
  const route = useRoute();
  const key = route.join('/');

  // Remember the last studied section (study pages only)
  useEffect(() => {
    if (route[0] === 'file') {
      const f = getFile(route[1]);
      const st = STAGES.find((s) => s.key === route[2]);
      if (f && st) actions.setLast(`/file/${f.id}/${st.key}`, `${f.id === 'file1' ? 'الملف الأول' : 'الملف الثاني'} · ${st.ar}`);
    } else if (route[0] && LABELS[route[0]]) {
      actions.setLast(`/${route[0]}`, LABELS[route[0]]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  let page;
  switch (route[0]) {
    case 'file': {
      const f = getFile(route[1] ?? '');
      page = f ? <FilePage key={f.id} file={f} stage={route[2]} /> : <Dashboard />;
      break;
    }
    case 'audio':
      page = <AudioLectures />;
      break;
    case 'compare':
      page = <Comparison />;
      break;
    case 'exam':
      page = <ExamSimulator />;
      break;
    case 'flashcards':
      page = <Flashcards />;
      break;
    case 'review':
      page = <QuickReview />;
      break;
    case 'mistakes':
      page = <Mistakes />;
      break;
    default:
      page = <Dashboard />;
  }

  return <Layout route={route}>{page}</Layout>;
}
