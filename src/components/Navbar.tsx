import { Link, NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/estimate", label: "Estimate" },
  { to: "/analytics", label: "Analytics" },
  { to: "/methodology", label: "Methodology" },
];

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200 px-12 py-3 flex items-center justify-between sticky top-0 z-10">
      <Link
        to="/"
        className="font-bold text-lg text-brand-800 hover:text-brand-700"
      >
        EstimAPT · Chișinău
      </Link>

      <ul className="flex gap-7">
        {navItems.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `text-sm font-medium ${
                  isActive
                    ? "text-brand-800 border-b-2 border-brand-800 pb-4 -mb-4"
                    : "text-slate-600 hover:text-slate-900"
                }`
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="flex gap-3">
        <Link
          to="/login"
          className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="px-4 py-2 text-sm font-medium bg-brand-600 text-white rounded-md hover:bg-brand-700"
        >
          Sign up
        </Link>
      </div>
    </nav>
  );
}
