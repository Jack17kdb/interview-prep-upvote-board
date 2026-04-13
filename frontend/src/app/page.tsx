import PostComponent from '@/components/PostComponent';
import TipComponent from '@/components/TipComponent';
import FilterComponent from '@/components/FilterComponent';

const Home = () => {
  return (
    <main className="min-h-screen bg-gray-50 text-slate-900">
      <div className="max-w-2xl mx-auto py-12 px-4">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">
            Full Stack Dev Interview Tips
          </h1>
          <p className="text-lg text-gray-500">
            Crowdsourced wisdom for your next technical round.
          </p>
        </header>

        <PostComponent />
        <FilterComponent />
        <TipComponent />
      </div>
    </main>
  );
};

export default Home;
