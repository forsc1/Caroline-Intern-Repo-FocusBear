import Counter from './Counter.jsx';
import HabitList from './HabitList.jsx';
import EffectDemo from './EffectDemo.jsx';
import MemoDemo from './MemoDemo.jsx';
import { useTranslation } from 'react-i18next';
import ProfileForm from './ProfileForm.jsx';
import ApiDemo from './ApiDemo.jsx';
import DebugDemo from './DebugDemo.jsx';

function Home() {
  const { t, i18n } = useTranslation();

  return (
    <div className="flex flex-col items-center gap-8 py-12">

      <h1 className="text-4xl font-bold text-amber-950">
        {t("welcome")}
      </h1>

      <p className="text-lg text-amber-900">
        {t("description")}
      </p>

      <div className="flex gap-4">
        <button
          onClick={() => i18n.changeLanguage("en")}
          className="rounded-lg bg-amber-800 px-4 py-2 text-white hover:bg-amber-900"
        >
          English
        </button>

        <button
          onClick={() => i18n.changeLanguage("es")}
          className="rounded-lg bg-orange-600 px-4 py-2 text-white hover:bg-orange-700"
        >
          Español
        </button>
      </div>

      <Counter />
      <HabitList />
      <EffectDemo />
      <MemoDemo />
      <ProfileForm />
      <ApiDemo />
      <DebugDemo />

    </div>
  );
}

export default Home;