const tabsContainers = document.querySelectorAll('.tabs');

tabsContainers.forEach(container => {
  const tabNavigation = container.querySelector('.tab__navigation');
  const tabs = Array.from(tabNavigation.querySelectorAll('.tab'));
  const contents = Array.from(container.querySelectorAll('.tab__content'));
  
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      const activeTab = tabNavigation.querySelector('.tab_active');
      const activeContent = container.querySelector('.tab__content_active');
      
      if (activeTab) {
        activeTab.classList.remove('tab_active');
      }
      
      if (activeContent) {
        activeContent.classList.remove('tab__content_active');
      }
      
      tab.classList.add('tab_active');
      contents[index].classList.add('tab__content_active');
    });
  });
});