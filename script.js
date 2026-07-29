// كود جافاسكريبت لموقع Fast Food Bechar — تم تحديثه ليتعامل مع العناصر الصحيحة ويحل مشكلة عدم الاستجابة للنقر
document.addEventListener('DOMContentLoaded', function () {
  const PASSCODE = '8584786839';
  const STORAGE_KEY = 'yb_fast_food_restaurants_v1';

  const openAdd = document.getElementById('openAdd');
  const passModal = document.getElementById('passModal');
  const closeModal = document.getElementById('closeModal');
  const checkPass = document.getElementById('checkPass');
  const passInput = document.getElementById('passInput');
  const addForm = document.getElementById('addForm');
  const submitAdd = document.getElementById('submitAdd');
  const restaurantsList = document.getElementById('restaurantsList');
  const showRestaurants = document.getElementById('showRestaurants');
  const contactBtn = document.getElementById('contactBtn');
  const waLink = document.getElementById('waLink');

  function loadRestaurants() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    try { return JSON.parse(raw); } catch (e) { return []; }
  }
  function saveRestaurants(arr) { localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); }

  function escapeHtml(text) {
    return String(text == null ? '' : text).replace(/[&<>\