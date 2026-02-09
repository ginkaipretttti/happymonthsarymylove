# How to Add Your Images and Music

## IMAGES - Easy Steps

1. **Create folder:**
   - Look in the file explorer on the left
   - Right-click on `public` folder
   - Create new folder named: `images`

2. **Add your photos:**
   - Click into `public/images` folder
   - Upload or drag your photo files (JPG, PNG)
   - Name them: `photo1.jpg`, `photo2.jpg`, `photo3.jpg`, etc.

3. **Update gallery:**
   - Open `components/gallery.tsx`
   - Look for this section at the top:
   ```
   const PHOTO_FRAMES: PhotoFrame[] = [
     {
       id: 1,
       title: 'Our First Moment',
       message: 'The day everything changed',
       imageUrl: '/images/photo1.jpg',  ← CHANGE THIS
     },
   ```
   - Change the `imageUrl` to match your photo names
   - Example: `/images/photo1.jpg`, `/images/photo2.jpg`, etc.

---

## MUSIC - Easy Steps

1. **Create folder:**
   - Look in the file explorer on the left
   - Right-click on `public` folder
   - Create new folder named: `audio`

2. **Add your music:**
   - Click into `public/audio` folder
   - Upload your MP3 file
   - Name it: `love-song.mp3` (or any name you want)

3. **Update gallery:**
   - Open `components/gallery.tsx`
   - Look for this line at the top:
   ```
   const MUSIC_URL = '/audio/your-song.mp3'
   ```
   - Change it to match your music file name
   - Example: `/audio/love-song.mp3`

---

## File Structure Example

After adding files, your project should look like:

```
/public
  /images
    - photo1.jpg
    - photo2.jpg
    - photo3.jpg
    - photo4.jpg
    - photo5.jpg
  /audio
    - love-song.mp3
```

---

## Ready to Deploy?

Once you've added all your images and music files:
1. Preview the app to make sure everything looks good
2. Click the **Publish** button to deploy to Vercel
