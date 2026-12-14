export default function HomeView({
  navbarComponent,
  searchComponent,
}) {
  return (
    <div className="home-page-wrapper">
      {navbarComponent}
      {searchComponent}
    </div>
  );
}
