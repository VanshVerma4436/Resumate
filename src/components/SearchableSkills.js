import React, { useState, useEffect } from 'react';
import { Search, X, Plus } from 'lucide-react';

const SearchableSkills = ({
  allSkills,
  selectedSkills,
  onSkillsChange,
  placeholder = "Search skills...",
  maxSkills = 20
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredSkills, setFilteredSkills] = useState(allSkills);
  const [showDropdown, setShowDropdown] = useState(false);

  // Filter skills based on search term
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredSkills(allSkills);
    } else {
      const filtered = allSkills.filter(skill =>
        skill.label.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !selectedSkills.includes(skill.label)
      );
      setFilteredSkills(filtered);
    }
  }, [searchTerm, allSkills, selectedSkills]);

  const handleAddSkill = (skill) => {
    if (!selectedSkills.includes(skill.label) && selectedSkills.length < maxSkills) {
      onSkillsChange([...selectedSkills, skill.label]);
      setSearchTerm('');
      setShowDropdown(false);
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    onSkillsChange(selectedSkills.filter(skill => skill !== skillToRemove));
  };

  const handleAddCustomSkill = () => {
    const customSkills = searchTerm.split(',').map(skill => skill.trim()).filter(skill => skill);
    const newSkills = [...selectedSkills];
    
    customSkills.forEach(skill => {
      if (!newSkills.includes(skill) && newSkills.length < maxSkills) {
        newSkills.push(skill);
      }
    });
    
    onSkillsChange(newSkills);
    setSearchTerm('');
    setShowDropdown(false);
  };

  return (
    <div className="space-y-3">
      {/* Selected Skills Display */}
      {selectedSkills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedSkills.map((skill, index) => (
            <span
              key={index}
              className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-800"
            >
              {skill}
              <button
                onClick={() => handleRemoveSkill(skill)}
                className="ml-2 text-primary-600 hover:text-primary-800"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
        
        {/* Add Custom Skill Button */}
        {searchTerm.trim() && !filteredSkills.some(skill => skill.label.toLowerCase() === searchTerm.toLowerCase()) && (
          <button
            onClick={handleAddCustomSkill}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-primary-600 hover:text-primary-800"
          >
            <Plus className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Skills Dropdown */}
      {showDropdown && (searchTerm.trim() || filteredSkills.length > 0) && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-hidden">
          <div className="max-h-48 overflow-y-auto">
            {filteredSkills.length > 0 ? (
              filteredSkills.map((skill) => (
                <div
                  key={skill.value}
                  className="px-4 py-2 cursor-pointer text-sm hover:bg-gray-50 transition-colors text-gray-700"
                  onClick={() => handleAddSkill(skill)}
                >
                  {skill.label}
                </div>
              ))
            ) : searchTerm.trim() ? (
              <div className="px-4 py-3 text-sm text-gray-500 text-center">
                No matching skills found. Press + to add custom skill.
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Skills Limit Warning */}
      {selectedSkills.length >= maxSkills && (
        <p className="text-sm text-amber-600">
          Maximum {maxSkills} skills reached. Remove some skills to add more.
        </p>
      )}

      {/* Skills Count */}
      <p className="text-sm text-gray-500">
        {selectedSkills.length} of {maxSkills} skills selected
      </p>
    </div>
  );
};

export default SearchableSkills;
