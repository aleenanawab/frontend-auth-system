import { Link } from 'react-router-dom';

const ProductCard = ({ product, onDelete }) => {
  const getCategoryColor = (category) => {
    const colors = {
      Electronics: 'bg-purple-100 text-purple-800',
      Clothing: 'bg-pink-100 text-pink-800',
      Food: 'bg-green-100 text-green-800',
      Books: 'bg-yellow-100 text-yellow-800',
      Other: 'bg-gray-100 text-gray-800'
    };
    return colors[category] || colors.Other;
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-gray-800">{product.name}</h3>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(product.category)}`}>
            {product.category}
          </span>
        </div>
        
        <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
        
        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-blue-600">${product.price}</span>
          <span className="text-sm text-gray-500">Stock: {product.quantity}</span>
        </div>
        
        <div className="flex space-x-2">
          <Link
            to={`/edit-product/${product._id}`}
            className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg transition text-center"
          >
            Edit
          </Link>
          <button
            onClick={() => onDelete(product._id)}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;