<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Posts</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <!-- Form Tambah / Edit -->
      <ion-card>
        <ion-card-header>
          <ion-card-title>{{ editId ? "Edit Post" : "Tambah Post" }}</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <ion-item class="input-item">
            <ion-label position="stacked">Judul</ion-label>
            <ion-input v-model="title"></ion-input>
          </ion-item> 
          <ion-item class="input-item">
            <ion-label position="stacked">Isi</ion-label>
            <ion-textarea v-model="body"></ion-textarea>
          </ion-item>

          <ion-button expand="block" @click="savePost">
            {{ editId ? "Update" : "Simpan" }}
          </ion-button>
          <ion-button v-if="editId" expand="block" fill="outline" @click="resetForm">
            Batal
          </ion-button>
        </ion-card-content>
      </ion-card>

      <!-- List Posts -->
      <ion-card v-for="post in posts" :key="post.id">
        <ion-card-header>
          <ion-card-title>{{ post.judul }}</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <p>{{ post.deskripsi }}</p>
          <ion-button size="small" fill="outline" @click="editPost(post)">Edit</ion-button>
          <ion-button size="small" color="danger" fill="outline" @click="removePost(post.id)">Hapus</ion-button>
        </ion-card-content>
      </ion-card>

      <!-- ✅ Toast Notifikasi -->
      <ion-toast
        :is-open="showToast"
        message="Data berhasil disimpan!"
        duration="2000"
        color="success"
        @didDismiss="showToast = false"
      ></ion-toast>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import {
  IonPage, IonHeader, IonToolbar, IonTitle,
  IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonItem, IonLabel, IonInput, IonTextarea, IonButton, IonToast
} from "@ionic/vue";

// state
const posts = ref<any[]>([]);
const title = ref("");
const body = ref("");
const editId = ref<number | null>(null);
const showToast = ref(false); // <-- untuk notifikasi

// API url
const API_URL = "http://localhost/api_posts/api.php";

// ambil data
const fetchPosts = async () => {
  const res = await fetch(API_URL);
  posts.value = await res.json();
};

// simpan
const savePost = async () => {
  if (!title.value || !body.value) return;

  if (editId.value) {
    await fetch(API_URL, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editId.value,
        judul: title.value,
        deskripsi: body.value
      })
    });
  } else {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        judul: title.value,
        deskripsi: body.value
      })
    });
    const newPost = await res.json();
    posts.value.unshift(newPost);
  }

  resetForm();
  fetchPosts();
  showToast.value = true; // <-- tampilkan notifikasi sukses
};

// hapus
const removePost = async (id: number) => {
  await fetch(`${API_URL}?id=${id}`, { method: "DELETE" });
  posts.value = posts.value.filter(p => p.id !== id);
};

// edit
const editPost = (post: any) => {
  editId.value = post.id;
  title.value = post.judul;
  body.value = post.deskripsi;
};

// reset form
const resetForm = () => {
  editId.value = null;
  title.value = "";
  body.value = "";
};

onMounted(() => {
  fetchPosts();
});
</script>

<style scoped>
.input-item {
  margin-top: 10px;
}
</style>
