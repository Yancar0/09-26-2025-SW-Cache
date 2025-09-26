// Nombre de la caché (incluye versión para actualizar fácil)
const cacheName = 'helloworld-v1';


// Evento INSTALL → guarda en caché
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(cacheName).then(cache => {
      return cache.addAll(
        [
            // Archivos a cachear durante la instalación
            'index.html',
            'bootstrap.min.css',
            'bootstrap.bundle.min.js',
            'unicorn.jpg',
            'sw.js'
        ]
      );
    })
  );
});

// Evento ACTIVATE → limpia caches viejas
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== cacheName).map(key => caches.delete(key))
      );
    })
  );
});

// Evento FETCH → estrategia cache first con fallback
self.addEventListener('fetch', event => {
  console.log('Interceptando:', event.request.url);

  // Caso especial: cualquier .jpg responde con unicorn.jpg
  if (/\.jpg$/.test(event.request.url)) {
    event.respondWith(caches.match('unicorn.jpg'));
    return;
  }

  // Para lo demás: intenta caché primero, luego red
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});


/*var cacheName = 'helloword';

self.addEventListener(
    'install',
    event=>{ //funtion (event)
        event.waitUntil(
            caches.open(cacheName)
            .then(
                cache=> //funtion (cache) 
                    cache.addAll(
                        [
                            'sw.js',
                            'unicorn.jpg', 
                            'index.html',
                            'bootstrap-grid.min.css',
                            'bootstrap.min.js',

                        ]
                    )
            )
        );
    }
);

self.addEventListener('fetch', function(event){
    event.respondWith(
        caches.match(event.request)
        .then(function(response){
            if (response){
                return response
            }
            return fetch(event.request); //#E
        })
    );
});







self.addEventListener(
    'fetch',
    function(event){
        console.log(event.request.url)
        if(/\.jpg$/.test(event.request.url)){
            event.respondWith(fetch('unicorn.jpg'))
        }
        else{
            event.respondWith(
                caches.match(event.request)
                .then(
                    function(respuesta){
                        if (respuesta){
                            return respuesta
                        }
                        return fetch(event.request)
                    }
                )
            );
        }
    }
);

self.addEventListener('fetch', function(event){
    event.respondWith(
        caches.match(event.request)
            .then(function(response){
                return response
            }
        )
    );
});

*/