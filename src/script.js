const bookmarkName = document.querySelector('#bookmark-name');
const bookmarkUrl = document.querySelector('#bookmark-url');
const addBtn = document.querySelector('#add-btn');
const bookmarkContainer = document.querySelector('.bookmark-container');

document.addEventListener('DOMContentLoaded', loadBookmark)


addBtn.addEventListener('click', () => {
  const name = bookmarkName.value.trim();
  const url = bookmarkUrl.value.trim();

  if (!name || !url) {
    alert("Please enter both name and URL.");
    return;
  } else {
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      alert("Please enter a valid URL starting with http:// or https://");
      return;
    }
  }

  addBookmark(name, url);
  saveBookmark(name, url)

  bookmarkName.value = '';
  bookmarkUrl.value = '';
});

function addBookmark(name, url) {
  bookmarkContainer.className = 'opacity-100 mt-5'
  const li = document.createElement('li');
  li.className = 'flex justify-between items-center bg-gray-100 p-2 rounded-md mb-2 shadow';

  const link = document.createElement('a');
  link.className = 'font-bold  underline hover:text-blue-800 break-all cursor-pointer transition-colors duration-200'
  link.href = url;
  link.target = '_blank'
  link.textContent = name;

  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.className = 'ml-4 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 cursor-pointer transition-colors duration-200'
  removeBtn.addEventListener('click', () => {
    bookmarkContainer.removeChild(li);
    removeBookmarkFromStorage(name, url)
  })

  li.appendChild(link);
  li.appendChild(removeBtn);

  bookmarkContainer.appendChild(li);
}


// If I have bookmark stored in localStorage It will load if not i will give empty array
function getBookmarkFromStorage() {
  const bookmarks = localStorage.getItem('bookmarks');
  return bookmarks ? JSON.parse(bookmarks) : [];
}

//When we wanted to save bookmark we need name + url so we can store to localStorage. 
function saveBookmark(name, url) {
  //First extracting the bookmarks we have on localStorage the in that localStorage only we push this bookmark also
  const bookmarks = getBookmarkFromStorage();
  bookmarks.push({ name, url });
  localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
}

function loadBookmark() {
  const bookmarks = getBookmarkFromStorage();
  bookmarks.forEach((bookmark) => addBookmark(bookmark.name, bookmark.url));
}

function removeBookmarkFromStorage(name, url) {
  let bookmarks = getBookmarkFromStorage();

  bookmarks = bookmarks.filter((bookmark) => bookmark.name !== name || bookmark.url !== url);
  localStorage.setItem('bookmarks', JSON.stringify(bookmarks))
}