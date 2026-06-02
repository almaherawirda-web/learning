  <script setup>
    import {ref} from 'vue'
    const text = ref([
    {
      "adjective": "abcd",
      "description": "123"
    },
    {
      "adjective": "abcd",
      "description": "123"
    },
    {
      "adjective": "abcd",
      "description": "123"
    },
    ])
  </script>

  <template>
      <main>
        <section>
          <h2>
            <!-- ini manggil array, si text[0] itu manggil name nya sama urutan keberapa dan si .adjective itu berarti manggil bagian adjectivenya, kalau mau descripton tinggal diganti aja jadi .description -->
            Hallo <span class="highlight">{{ text[0].adjective }}</span>
          </h2>
          <p>{{ text[0].description }}</p>
        </section>
        <section>
          <h2>
            Hallo <span class="highlight">{{ text[1].adjective }}</span>
          </h2>
          <p>{{ text[1].description }}</p>
        </section>
        <section>
          <h2>
            Hallo <span class="highlight">{{ text[2].adjective }}</span>
          </h2>
          <p>{{ text[2].description }}</p>
        </section>
        <!-- <h1>Hello, {{name}}</h1> 
              <p>
                Ini Tulisan 
                <a href="https://vuejs.org/" target="_blank">Vue JS</a>
              </p> -->
      </main>
  </template>

  <style scoped>
      main{
        background: #CCD6D9;
        max-width: 90%;
        border-radius: 90%;
        padding: 35px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
      }

      section {
        display: flex;
        width: 100%;
        flex-direction: column;
        gap: 10px;
        margin-bottom: 25px;
      }

      p {
        font-weight: bold;
        font-style: italic;
        font-size: 2rem;
        text-align: left;
      }

      p::before {
        content: '""';
      }

      p::after {
        content: '""';
      }

      span {
        align-self: end;
        color: #406473;
      }

      span::before {
        content: "-";
      }

      button {
        background:  #406473;
        color: white;
        padding: 10px;
        border: 0;
        font-size: 1.2rem;
        border-radius: 0 5px 0 5px;
        font-weight: bold;
        margin-top: 20px;
        cursor: pointer;
        transition: transform 0.2s;
      }

      button:hover{
        transform: scale(1.05);
      }
      
  </style>
