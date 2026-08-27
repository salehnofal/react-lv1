import Challenge01Welcome from './challenges/Challenge01Welcome.jsx';
import Challenge02Counter from './challenges/Challenge02Counter.jsx';
import Challenge03Password from './challenges/Challenge03Password.jsx';
import Challenge04UserStatus from './challenges/Challenge04UserStatus.jsx';
import Challenge05ProductCard from './challenges/Challenge05ProductCard.jsx';
import Challenge06DynamicProductList from './challenges/Challenge06DynamicProductList.jsx';
import Challenge07StudentGrade from './challenges/Challenge07StudentGrade.jsx';
import Challenge08LoginForm from './challenges/Challenge08LoginForm.jsx';
import Challenge09TodoList from './challenges/Challenge09TodoList.jsx';
import Challenge10StudentSearch from './challenges/Challenge10StudentSearch.jsx';
import StudentManagement from './pages/StudentManagement.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container">
          <p className="eyebrow">welcome to me web site</p>
          <h1> JSX level 1</h1>
          <p>
            here i will solve the level 1 code           </p>
        </div>
      </header>

      <main className="container content">
        <Challenge01Welcome />
        <Challenge02Counter />
        <Challenge03Password />
        <Challenge04UserStatus />
        <Challenge05ProductCard />
        <Challenge06DynamicProductList />
        <Challenge07StudentGrade />
        <Challenge08LoginForm />
        <Challenge09TodoList />
        <Challenge10StudentSearch />
        <div className="mini-project-wrapper">
          <StudentManagement />
        </div>
      </main>

      <footer className="site-footer">
        <div className="container"></div>
      </footer>
    </div>
  );
}
