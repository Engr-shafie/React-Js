import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { recipes, categories } from './recipesData';

const CategoryRecipes = () => {
  const { categoryId } = useParams();

  // Haddii user-ku joogo /categories oo aanu weli dooran categoryId
  if (!categoryId) {
    return (
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Select a Category</h2>
        <p className="text-sm text-gray-500">
          Choose a category from the sidebar on the left to filter recipes.
        </p>
      </div>
    );
  }

  const currentCategory = categories.find((c) => c.id === categoryId);
  const filteredRecipes = recipes.filter((r) => r.category === categoryId);

  if (!currentCategory) {
    return (
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900">Category not found</h2>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{currentCategory.name}</h1>
        <p className="text-sm text-gray-500">{currentCategory.description}</p>
      </div>

      {filteredRecipes.length === 0 ? (
        <div className="bg-white rounded-xl p-6 shadow-sm text-gray-500 text-sm">
          No recipes found in this category yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {filteredRecipes.map((recipe) => (
            <Link
              key={recipe.id}
              to={`/recipes/${recipe.id}`}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {recipe.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4">{recipe.description}</p>
              </div>
              <div>
                <span className="inline-block bg-rose-50 text-rose-600 text-xs font-medium px-3 py-1 rounded-md">
                  {recipe.category}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryRecipes;