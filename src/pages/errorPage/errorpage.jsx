import React from 'react';
import { Link } from 'react-router';

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        
        {/* Error Code */}
        <h1 className="text-9xl font-extrabold text-primary">404</h1>

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold mt-4">
          Oops! Page not found
        </h2>

        {/* Description */}
        <p className="mt-4 text-base-content/70">
          The page you are looking for doesn’t exist or has been moved.
        </p>

        {/* Illustration (optional emoji / icon) */}
        <div className="text-6xl mt-6">🚧</div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
          
          <Link to="/">
            <button className="btn btn-primary rounded-full px-6 shadow-lg">
              Go Home
            </button>
          </Link>

          <button
            onClick={() => window.history.back()}
            className="btn btn-outline rounded-full px-6"
          >
            Go Back
          </button>

        </div>

      </div>
    </div>
  );
};

export default ErrorPage;