<template>
  <div class="flex flex-col items-center justify-center min-h-[80vh] bg-white p-6 text-center animate-fade-in">
    <div class="max-w-md w-full">
      
      <div class="mb-8 flex justify-center">
        <div class="relative">
          <div class="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center">
            <svg class="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div class="absolute -bottom-1 -right-1 bg-white rounded-full p-1">
            <svg class="w-6 h-6 text-red-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
          </div>
        </div>
      </div>

      <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Pagina non trovata</h1>
      
      <p class="text-gray-500 mt-4 mb-10 text-lg leading-relaxed">
        L'immagine o la sezione che stai cercando non esiste o è stata spostata.
      </p>
      
      <router-link 
        to="/gallery" 
        class="inline-flex items-center justify-center px-8 py-3 bg-primary-button text-white font-medium rounded-btn hover:bg-primary-button-hover transition-all shadow-btn active:scale-95"
      >
        Torna alla galleria
      </router-link>
    </div>
  </div>
</template>