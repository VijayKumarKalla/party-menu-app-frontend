import React, { useState, useMemo } from "react";
import { Routes, Route } from "react-router-dom";
import IngredientPage from "./routes/IngredientPage";
import dishesData from "./data/dishes.json";
import Modal from "./components/Modal";
import Header from "./components/Header";
import Tabs from "./components/Tabs";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import DishList from "./components/DishList";
import SummaryBar from "./components/SummaryBar";
import { MEAL_TABS } from "./utils/constants";

export default function App() {
  const [activeTab, setActiveTab] = useState("MAIN COURSE");
  const [searchText, setSearchText] = useState("");
  const [filterType, setFilterType] = useState(""); 
  // "" = both, "VEG" = only veg, "NON-VEG" = only nonveg
  
  const [selectedMap, setSelectedMap] = useState({}); // {dishId: true}
  const [selectedDish, setSelectedDish] = useState('');

  const filteredByTab = useMemo(() => {
    return dishesData.filter(d => d.mealType === activeTab);
  }, [activeTab]);

  const filteredByTypeAndSearch = useMemo(() => {
    return filteredByTab.filter(d => {
      // Type filter
      if (filterType === "VEG" && d.type !== "VEG") return false;
      if (filterType === "NON-VEG" && d.type !== "NON-VEG") return false;
  
      // Search filter
      const s = searchText.trim().toLowerCase();
      if (!s) return true;
      return d.name.toLowerCase().includes(s);
    });
  }, [filteredByTab, filterType, searchText]);
  

  // counts per tab
  const selectedCounts = useMemo(() => {
    const counts = {};
    MEAL_TABS.forEach(t => (counts[t.id] = 0));
    Object.keys(selectedMap).forEach(idStr => {
      const id = Number(idStr);
      const dish = dishesData.find(d => d.id === id);
      if (dish) counts[dish.mealType] = (counts[dish.mealType] || 0) + 1;
    });
    return counts;
  }, [selectedMap]);

  const totalSelected = Object.keys(selectedMap).length;

  function toggleSelect(dishId) {
    setSelectedMap(prev => {
      const next = { ...prev };
      if (next[dishId]) delete next[dishId];
      else next[dishId] = true;
      return next;
    });
  }

  function modalOpen(dishId) {
    setSelectedDish(dishesData.find(dish => dishId === dish.id));
  }
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="app">
{ selectedDish &&            <Modal closeModal={() => setSelectedDish('')}
                dish={selectedDish}
                selectedMap={selectedMap}
                onToggleSelect={toggleSelect}/>}
            <Header />
            <main className="container">
              <Tabs
                tabs={MEAL_TABS}
                active={activeTab}
                onChange={t => setActiveTab(t)}
                counts={selectedCounts}
              />
              <div className="controls-row">
                <SearchBar value={searchText} onChange={setSearchText} />
                <Filters filterType={filterType} setFilterType={setFilterType} />

              </div>

              <DishList
                dishes={filteredByTypeAndSearch}
                selectedMap={selectedMap}
                onToggleSelect={toggleSelect}
                modalOpen={modalOpen}
              />
            </main>

            <SummaryBar total={totalSelected} />
          </div>
        }
      />
      <Route path="/ingredient/:id" element={<IngredientPage selectedMap={selectedMap} />} />
    </Routes>
  );
}
