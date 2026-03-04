import './style.css'
import axios from 'axios'

const API_URL = "https://bachdang-be-production.up.railway.app" 

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="min-h-screen bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center p-4 font-sans">
    <div class="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md transform transition-all hover:scale-105">
      <div class="flex justify-center mb-4">
        <div class="bg-orange-100 p-3 rounded-full">
           <svg class="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path>
           </svg>
        </div>
      </div>
      <h1 class="text-3xl font-extrabold text-gray-800 mb-2 text-center">Shopee Convert</h1>
      <p class="text-gray-500 text-center mb-8 text-sm">Rút gọn link Shopee Affiliate nhanh chóng</p>
      
      <div class="space-y-5">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="text-xs font-bold text-gray-400 uppercase tracking-wider">Sub ID 1</label>
            <input id="sub1" type="text" class="mt-1 block w-full bg-gray-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-orange-500 outline-none" placeholder="FB">
          </div>
          <div>
            <label class="text-xs font-bold text-gray-400 uppercase tracking-wider">Sub ID 2</label>
            <input id="sub2" type="text" class="mt-1 block w-full bg-gray-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-orange-500 outline-none" placeholder="Group">
          </div>
        </div>
        
        <div>
          <label class="text-xs font-bold text-gray-400 uppercase tracking-wider">Shopee Original Link</label>
          <input id="link" type="text" class="mt-1 block w-full bg-gray-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-orange-500 outline-none" placeholder="https://shopee.vn/...">
        </div>
        
        <button id="convertBtn" class="w-full bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-orange-700 active:scale-95 transition-all duration-200">
          CONVERT NOW
        </button>

        <div id="resultArea" class="hidden mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div class="flex items-center justify-between bg-white border border-green-300 p-3 rounded-md">
            <span id="shortLinkText" class="text-green-700 font-medium truncate mr-2"></span>
            <button id="copyBtn" class="bg-green-600 text-white text-xs px-3 py-1.5 rounded flex items-center gap-1 hover:bg-green-700">
              <span>Copy</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
`

// 2. LOGIC XỬ LÝ
const btn = document.querySelector<HTMLButtonElement>('#convertBtn')!
const resultArea = document.querySelector<HTMLDivElement>('#resultArea')!
const shortLinkText = document.querySelector<HTMLSpanElement>('#shortLinkText')!
const copyBtn = document.querySelector<HTMLButtonElement>('#copyBtn')!

// Logic cho nút Copy
copyBtn.addEventListener('click', () => {
  if (shortLinkText.innerText) {
    navigator.clipboard.writeText(shortLinkText.innerText);
    copyBtn.innerText = "Copied!";
    setTimeout(() => { copyBtn.innerText = "Copy"; }, 2000);
  }
});

// Logic cho nút Convert
btn.addEventListener('click', async () => {
  const sub1 = (document.querySelector('#sub1') as HTMLInputElement).value
  const sub2 = (document.querySelector('#sub2') as HTMLInputElement).value
  const link = (document.querySelector('#link') as HTMLInputElement).value

  if (!link) return alert("Vui lòng dán link Shopee!")

  btn.innerText = "Processing..."
  btn.disabled = true

  try {
    // Gửi yêu cầu đến Backend trên Railway
    const response = await axios.post(`${API_URL}/convert`, { sub1, sub2, link })
    
    // Hiển thị kết quả nhận được từ Bitly/Server
    if (response.data.shortLink) {
      resultArea.classList.remove('hidden')
      shortLinkText.innerText = response.data.shortLink
    }
  } catch (error) {
    console.error(error)
    alert("Lỗi kết nối Backend! Hãy kiểm tra:\n1. URL Railway có đúng không?\n2. Server Railway có đang chạy (Active) không?")
  } finally {
    btn.innerText = "CONVERT NOW"
    btn.disabled = false
  }
})