import React, { useState } from 'react'
import Hero from './Hero'
import DiscussionForum from './Discussion'

export default function Forum() {
  const [showNewMessageForm, setShowNewMessageForm] = useState(false); 
  const [filterCategory, setFilterCategory] = useState('Toutes les catégories'); 
  
  const handleNewMessageClick = () => {
    setShowNewMessageForm(true);
  };

  const handleCloseForm = () => {
    setShowNewMessageForm(false);
  };

  const handleFilterChange = (category) => {
    setFilterCategory(category);
  };

  return (
    <div>
      {/* HERO SECTION - Title, subtitle, and buttons */}
      <Hero 
        onNewMessageClick={handleNewMessageClick}
        onFilterChange={handleFilterChange}
      />
      
      {/* DISCUSSION SECTION - Messages and form */}
      <DiscussionForum 
        showNewMessageForm={showNewMessageForm} 
        onCloseForm={handleCloseForm}
        filterCategory={filterCategory}
      />
    </div>
  )
}
