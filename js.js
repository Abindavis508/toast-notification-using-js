let toastBox = document.getElementById('ToastBox');
let successMsg = '<i class="mx-1 font-[35px] text-green-500 fa-solid fa-circle-check"></i> successfully completed';
let errorMsg='<i class="mx-1 font-[35px] text-orange-500 fa-solid fa-circle-xmark"></i> please fix the error';
let invalidMsg=' <i class="mx-1 font-[35px] text-red-500 fa-solid fa-circle-exclamation"></i> invalid input,check again';
function showToast(msg) {
    let toast = document.createElement('div');
    toast.innerHTML = msg ;
    toast.classList.add(
        'bg-white', 
    'w-[400px]',          
    'h-[80px]',      
    'font-medium',
    'my-4', 
    'mx-0',
    'flex',
    'items-center',
      'shadow-xl'
    );
    ToastBox.appendChild(toast);
}