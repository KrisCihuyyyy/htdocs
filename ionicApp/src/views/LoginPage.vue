<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Login</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-card>
        <ion-card-header>
          <ion-card-title>Silakan Login</ion-card-title>
        </ion-card-header>

        <ion-card-content>
          <ion-item>
            <ion-label position="stacked">Username</ion-label>
            <ion-input v-model="username" placeholder="Masukkan username"></ion-input>
          </ion-item>

          <ion-item>
            <ion-label position="stacked">Password</ion-label>
            <ion-input v-model="password" type="password" placeholder="Masukkan password"></ion-input>
          </ion-item>

          <ion-button expand="block" @click="login">LOGIN</ion-button>
        </ion-card-content>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton } from '@ionic/vue'

const router = useRouter()
const username = ref('')
const password = ref('')

const login = async () => {
  const res = await fetch('http://127.0.0.1/api_posts/api_login.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: username.value, password: password.value })
  })
  const data = await res.json()

  if (data.success) {
    localStorage.setItem('isLoggedIn', 'true')
    router.push('/tabs/home')
  } else {
    alert(data.message)
  }
}
</script>
