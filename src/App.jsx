import { useState } from 'react'
import { useRef } from 'react';
import './App.css'
import './styles/main.scss'

import NightIcon from './icons/Night.svg'
import SearchIcon from './icons/Search.svg'
import PlusIcon from './icons/Plus.svg'
import EditIcon from './icons/Edit.svg'
import DeleteIcon from './icons/Delete.svg'

import Detective from './images/Detective.png'

import Modal from './components/Modal'


function App() {

  const [isModalEditOpen, setIsModalEditOpen] = useState(false);

  const openModalEdit = (item) => {
    setEditingItem(item);
    setIsModalEditOpen(true);
  };


  const [isModalOneOpen, setIsModalOneOpen] = useState(false);

  const openModalOne = () => {
    setIsModalOneOpen(true);
  };


  const [items, setItems] =useState([]);

  const inputRef = useRef(null);

  const createItem = () => {
    const newItem ={
      id: Date.now(),
      name: inputRef.current.value,
      checked:false,
    };
    setItems((prevItems) => [...prevItems, newItem]);
    setIsModalOneOpen(false);
  };


  const [isChecked, setIsChecked] = useState(false);

  const handleToggle = (id) => {
    setItems(prev => 
      prev.map(item => 
        item.id === id 
        ? { ...item, checked: !item.checked}
        : item
      )
    );

    setIsChecked(!isChecked);
  };

  const [editingItem, setEditingItem] = useState(null);

  const editInputRef = useRef(null);

  const editItem = () =>{
    setItems(prev=>
      prev.map(item => 
        item.id === editingItem.id 
        ? {
          ...item,
          name:editInputRef.current.value
        }
        : item
      )
    );
    setIsModalEditOpen(false);
    setEditingItem(null);
  };


  const deleteItem = (item) =>{
    setItems(items.filter((i) => i.id !== item.id));
  };


  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );


  const [filter, setFilter] = useState("all");

  const visibleItems = filteredItems.filter(item => {
    if (filter === "complete") {
      return item.checked;
    }

    if (filter === "incomplete") {
      return !item.checked;
    }
    return true;
  });


  return (
    <>
      <main className='todo container'>
        <div className="todo__header header">
          <div className="header__text">
            <h1 className="header__h1">ЛИСТ ЗАДАЧ</h1>
          </div>
          <div className="header__body">
            <input placeholder='Поиск задач...' type="text" className="header__input" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}/>
            <select value={filter} onChange={(e) => setFilter(e.target.value)} name="" id="" className="header__list">
              <option value="all" className="header__list-item">Все</option>
              <option value="complete" className="header__list-item">Выполненные</option>
              <option value="incomplete" className="header__list-item">Невыполненные</option>
            </select>
            <button className="header__button button">
              <img className="header__icon" src={NightIcon} alt="" />
            </button>
          </div>
        </div>
        <div className="todo__body body">
          <div className="body__menu">
              <div className="body__menu-list">
                {visibleItems.length === 0 ? (
                  <div className="body__empty">
                    <img src={Detective} alt="Нет задач" className="body__empty-image"/>
                    <p>Пусто...</p>
                  </div>
                  
                ) : (
                  visibleItems.map((item) => (
                  <div className="body__menu-item">
                    <div className="body__content">
                      <input  id={item.id} type="checkbox" value="yes" className="body__check" checked={item.checked} onChange={()=>handleToggle(item.id)} />
                      <label key={item.id} htmlFor={item.id} className={item.checked ? "body__label checked" : "body__label"}>{item.name}</label>
                    </div>
                    <div className="body__item-edit">
                      <button className="body__button-edit" onClick={() => openModalEdit(item)}>
                        <svg className='body__icon' viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12.0091 9.32736L14.4018 6.93468L14.4025 6.93398C14.7324 6.60414 14.8974 6.43916 14.9592 6.24885C15.0136 6.08133 15.0136 5.90088 14.9592 5.73337C14.8973 5.54292 14.7321 5.37769 14.4018 5.04738L12.9506 3.59625C12.6217 3.26735 12.4569 3.10257 12.2669 3.04082C12.0993 2.98639 11.9189 2.98639 11.7514 3.04082C11.5612 3.10261 11.3962 3.26759 11.0669 3.59695L11.0654 3.59837L8.67272 5.99106L2 12.6637V16H5.33636L12.0091 9.32736ZM8.67272 5.99106L12.0091 9.32736" stroke="#CDCDCD" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                      </button>
                      <button className="body__button-delete" onClick={() => deleteItem(item)}>
                        <svg className='body__icon' viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M3.87414 7.61505C3.80712 6.74386 4.49595 6 5.36971 6H12.63C13.5039 6 14.1927 6.74385 14.1257 7.61505L13.6064 14.365C13.5463 15.1465 12.8946 15.75 12.1108 15.75H5.88894C5.10514 15.75 4.45348 15.1465 4.39336 14.365L3.87414 7.61505Z" stroke="#CDCDCD" />
                          <path d="M14.625 3.75H3.375" stroke="#CDCDCD" stroke-linecap="round" />
                          <path d="M7.5 2.25C7.5 1.83579 7.83577 1.5 8.25 1.5H9.75C10.1642 1.5 10.5 1.83579 10.5 2.25V3.75H7.5V2.25Z" stroke="#CDCDCD" />
                          <path d="M10.5 9V12.75" stroke="#CDCDCD" stroke-linecap="round" />
                          <path d="M7.5 9V12.75" stroke="#CDCDCD" stroke-linecap="round" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))
                )}
                
              </div>
          </div>
          <button className="body__add" onClick={openModalOne}>
            <svg className='body__add-icon' viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M10.5 22.5C10.5 22.8978 10.658 23.2794 10.9393 23.5607C11.2206 23.842 11.6022 24 12 24C12.3978 24 12.7794 23.842 13.0607 23.5607C13.342 23.2794 13.5 22.8978 13.5 22.5V13.5H22.5C22.8978 13.5 23.2794 13.342 23.5607 13.0607C23.842 12.7794 24 12.3978 24 12C24 11.6022 23.842 11.2206 23.5607 10.9393C23.2794 10.658 22.8978 10.5 22.5 10.5H13.5V1.5C13.5 1.10218 13.342 0.720644 13.0607 0.43934C12.7794 0.158035 12.3978 0 12 0C11.6022 0 11.2206 0.158035 10.9393 0.43934C10.658 0.720644 10.5 1.10218 10.5 1.5V10.5H1.5C1.10218 10.5 0.720644 10.658 0.43934 10.9393C0.158035 11.2206 0 11.6022 0 12C0 12.3978 0.158035 12.7794 0.43934 13.0607C0.720644 13.342 1.10218 13.5 1.5 13.5H10.5V22.5Z" fill="#F7F7F7" />
            </svg>
          </button>
        </div>
        <Modal isOpen={isModalOneOpen} onClose={() => setIsModalOneOpen(false)}>
          <div className="modal__head">
            <h2 className="modal__h2">Новая задача</h2>
            <input ref={inputRef} type="text" className="modal__input" placeholder='Введите новую задачу...'/>
          </div>
          <div className="modal__buttons">
            <button className="modal__buttons-cancel" onClick={()=>setIsModalOneOpen(false)}>Отменить</button>
            <button className="modal__buttons-apply" onClick={createItem}>Применить</button>
          </div>
        </Modal>
        <Modal isOpen={isModalEditOpen} onClose={() => setIsModalEditOpen(false)}>
          <div className="modal__head">
            <h2 className="modal__h2">Изменение задачи</h2>
            <input ref={editInputRef} type="text" className="modal__input" placeholder='Измените свою задачу...'/>
          </div>
          <div className="modal__buttons">
            <button className="modal__buttons-cancel" onClick={()=>setIsModalEditOpen(false)}>Отменить</button>
            <button className="modal__buttons-apply" onClick={editItem}>Изменить</button>
          </div>
        </Modal>
      </main>
    </>
  )
}

export default App
