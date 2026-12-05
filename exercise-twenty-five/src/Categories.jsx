import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { categories } from './recipesData';

const Categories = () => {
  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar */}
      <aside className="w-full md:w-64 shrink-0">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Categories</h2>
          <nav className="flex flex-col space-y-2">
            {categories.map((cat) => (
              <NavLink
                key={cat.id}
                to={`/categories/${cat.id}`}
                className={({ isActive }) =>
                  `px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? 'bg-rose-50 text-rose-600 font-semibold'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                {cat.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>

      {/* Filtered Recipes Area (Nested Route Outlet) */}
      <section className="flex-1">
        <Outlet />
      </section>
    </div>
  );
};

export default Categories;