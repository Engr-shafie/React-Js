import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { recipes } from './recipesData';

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const recipe = recipes.find((item) => item.id === Number(id));

  if (!recipe) {
    return (
      <div className="bg-white rounded-xl p-8 shadow-sm text-center">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Recipe Not Found</h2>
        <p className="text-gray-600 mb-4">We couldn't find the recipe you're looking for.</p>
        <button
          onClick={() => navigate('/recipes')}
          className="text-rose-600 font-medium hover:underline"
        >
          ← Back to Recipes
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-8 md:p-10 shadow-sm border border-gray-100 max-w-3xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="text-sm font-medium text-rose-600 hover:text-rose-700 mb-4 inline-flex items-center transition"
      >
        ← Back to Recipes
      </button>

      {/* Recipe Title */}
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{recipe.title}</h1>
      <p className="text-gray-500 text-sm mb-8">{recipe.description}</p>

      {/* Two-column layout matching screenshot */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Ingredients */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Ingredients</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700 text-sm">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>

        {/* Instructions */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Instructions</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700 text-sm">
            {recipe.instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;