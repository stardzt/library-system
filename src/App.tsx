import './App.css'

function App() {
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 grid-rows-4 gap-4">
        <div role="button" tabIndex={0} onClick={() => document.getElementById('my_modal_2').showModal()} className="card bg-base-100 w-48 cursor-pointer hover:opacity-80 transition">
          <figure>
            <img
              className='h-64 w-48 rounded-sm'
              src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
              alt="Shoes" />
          </figure>
            <p className='text-center'><b>Book Title</b></p>
            <p className='text-sm text-center'>Book Author</p>
        </div>
        <div className="card bg-base-100 w-48">
          <figure>
            <img
              className='h-64 w-48 rounded-sm'
              src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
              alt="Shoes" />
          </figure>
            <p className='text-center'><b>Book Title</b></p>
            <p className='text-sm text-center'>Book Author</p>
        </div>
        <div className="card bg-base-100 w-48">
          <figure>
            <img
              className='h-64 w-48 rounded-sm'
              src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
              alt="Shoes" />
          </figure>
            <p className='text-center'><b>Book Title</b></p>
            <p className='text-sm text-center'>Book Author</p>
        </div>        
        <div className="card bg-base-100 w-48">
          <figure>
            <img
              className='h-64 w-48 rounded-sm'
              src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
              alt="Shoes" />
          </figure>
            <p className='text-center'><b>Book Title</b></p>
            <p className='text-sm text-center'>Book Author</p>
        </div>
        <div className="card bg-base-100 w-48">
          <figure>
            <img
              className='h-64 w-48 rounded-sm'
              src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
              alt="Shoes" />
          </figure>
            <p className='text-center'><b>Book Title</b></p>
            <p className='text-sm text-center'>Book Author</p>
        </div>
        <dialog id="my_modal_2" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Hello!</h3>
          <p className="py-4">Press ESC key or click outside to close</p>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
      </div>
    </>
  )
}

export default App
