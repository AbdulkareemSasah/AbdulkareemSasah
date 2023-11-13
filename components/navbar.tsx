import ThemeSwitcher from "./theme-switcher";

type Props = {};

export default function Navbar({}: Props) {
  return (
    <nav className="flex justify-between items-center fixed top-0 left-0 right-0 bg-[rgba(0,0,0,0.05)] bg-opacity-20 drop-shadow-md dark:bg-primary-dark w-full h-20 p-4">
      <div>
        <h1 className="text-4xl font-semibold text-tremor-title dark:text-dark-tremor-brand-emphasis">
          Abdulkareem Ali sasah
        </h1>
      </div>
      <div>
        <ul className="flex gap-2">
          <li>
            <a href="#" className="nav-item"></a>
          </li>
          <li>
            <a href="#" className="nav-item">
              home
            </a>
          </li>
          <li>
            <a href="#" className="nav-item active">
              home
            </a>
          </li>
          <li>
            <a href="#" className="nav-item">
              home
            </a>
          </li>
        </ul>
      </div>
      <div>
        <ThemeSwitcher />
      </div>
    </nav>
  );
}
