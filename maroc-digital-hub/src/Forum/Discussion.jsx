import React, { useState, useEffect } from 'react';
import { FaHeart, FaComment, FaTimes } from 'react-icons/fa';
import dbData from '../db.json';

export default function DiscussionForum({ 
  showNewMessageForm, 
  onCloseForm, 
  filterCategory 
}) {
  const [messages, setMessages] = useState(dbData.forumMessages); 
  const [filteredMessages, setFilteredMessages] = useState(dbData.forumMessages);
  const [newMessage, setNewMessage] = useState(''); 
  const [selectedCategory, setSelectedCategory] = useState('Général'); 

  useEffect(() => {
    if (filterCategory === 'Toutes les catégories') {
      setFilteredMessages(messages);
    } else {
      const filtered = messages.filter(msg => msg.category === filterCategory);
      setFilteredMessages(filtered);
    }
  }, [filterCategory, messages]); 

  const handlePostMessage = (e) => {
    e.preventDefault(); 
    
    if (newMessage.trim() === '') return;

    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    const userEmail = localStorage.getItem('userEmail') || '';
    
    const newPost = {
      id: messages.length + 1,
      author: isAuthenticated ? userEmail : 'Invité',
      avatar: null,
      timestamp: 'à l\'instant',
      category: selectedCategory,
      content: newMessage,
    };

    setMessages([newPost, ...messages]);
    
    setNewMessage('');
    
    onCloseForm();
  };

  const handleLike = (messageId) => {
    console.log('Liked message:', messageId);
  };

  const handleComment = (messageId) => {
    console.log('Show comments for message:', messageId);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* NEW MESSAGE FORM - Only show when button is clicked */}
        {showNewMessageForm && (
          <div className="bg-white p-5 rounded-lg shadow-sm border mb-8">
            
            {/* Form Header */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">
                Poster un nouveau message
              </h2>
              <button
                onClick={onCloseForm}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <FaTimes className="w-5 h-5" />
              </button>
            </div>
            
            {/* Form Content */}
            <form onSubmit={handlePostMessage}>
              {/* Category Selection */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Catégorie
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-2 border rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="Général">Général</option>
                  <option value="FinTech">FinTech</option>
                  <option value="AI">AI</option>
                  <option value="E-commerce">E-commerce</option>
                  <option value="HealthTech">HealthTech</option>
                  <option value="AgriTech">AgriTech</option>
                  <option value="GreenTech">GreenTech</option>
                </select>
              </div>
              
              {/* Message Text Area */}
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="w-full p-3 border rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
                rows="4"
                placeholder="Exprimez-vous..."
                required
              ></textarea>
              
              {/* Form Buttons */}
              <div className="flex justify-end mt-4 space-x-3">
                <button
                  type="button"
                  onClick={onCloseForm}
                  className="px-6 py-2 bg-gray-300 text-gray-700 font-semibold rounded-md hover:bg-gray-400 transition-colors duration-300"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-teal-600 text-white font-semibold rounded-md hover:bg-teal-700 transition-colors duration-300 disabled:bg-gray-400"
                  disabled={!newMessage.trim()}
                >
                  Publier
                </button>
              </div>
            </form>
          </div>
        )}

        {/* MESSAGES LIST */}
        <div className="space-y-4">
          {filteredMessages.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
              <p className="text-gray-500">Aucun message trouvé pour cette catégorie.</p>
            </div>
          ) : (
            filteredMessages.map((msg) => (
              <MessageCard 
                key={msg.id} 
                message={msg} 
                onLike={handleLike}
                onComment={handleComment}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function MessageCard({ message, onLike, onComment }) {
  const [likes, setLikes] = useState(Math.floor(Math.random() * 20) + 5);
  const [isLiked, setIsLiked] = useState(false);
  const [comments] = useState(Math.floor(Math.random() * 15) + 3);

  const handleLikeClick = () => {
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setIsLiked(!isLiked);
    onLike(message.id);
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'FinTech': return 'bg-green-100 text-green-800';
      case 'AI': return 'bg-blue-100 text-blue-800';
      case 'E-commerce': return 'bg-purple-100 text-purple-800';
      case 'HealthTech': return 'bg-red-100 text-red-800';
      case 'AgriTech': return 'bg-emerald-100 text-emerald-800';
      case 'GreenTech': return 'bg-lime-100 text-lime-800';
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      
      {/* Message Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          {/* User Avatar */}
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
            <span className="text-gray-600 font-semibold text-sm">
              {message.author.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          
          {/* User Info */}
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-gray-900">{message.author}</span>
              <span className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(message.category)}`}>
                {message.category}
              </span>
            </div>
            <span className="text-sm text-gray-500">{message.timestamp}</span>
          </div>
        </div>
      </div>

      {/* Message Content */}
      <div className="mb-4">
        <p className="text-gray-700 leading-relaxed">
          {message.content}
        </p>
      </div>

      {/* Message Footer - Likes and Comments */}
      <div className="flex items-center space-x-6 text-gray-500">
        <button 
          onClick={handleLikeClick}
          className={`flex items-center space-x-1 transition-colors ${
            isLiked ? 'text-red-500' : 'hover:text-red-500'
          }`}
        >
          <FaHeart className="w-4 h-4" />
          <span className="text-sm">{likes}</span>
        </button>
        
        <button 
          onClick={() => onComment(message.id)}
          className="flex items-center space-x-1 hover:text-blue-500 transition-colors"
        >
          <FaComment className="w-4 h-4" />
          <span className="text-sm">{comments} réponses</span>
        </button>
      </div>
    </div>
  );
}

