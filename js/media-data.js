/* ==========================================================================
   media-data.js
   -----------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU NEED TO EDIT TO ADD PHOTOS OR VIDEOS
   TO THE MEDIA PAGE.

   HOW TO ADD A NEW PHOTO:
     1. Drop the image file into the  assets/media/  folder.
     2. Copy one of the blocks below, paste it into the MEDIA_ITEMS array,
        and update:
          type:     "image"
          src:      "assets/media/your-file-name.jpg"
          caption:  a short description
          category: "performance" | "workshop" | "community"  (or your own —
                    just make sure it also appears in the categories list
                    at the top of media.html)
          big:      true to make it a larger, featured tile (use sparingly)

   HOW TO ADD A NEW VIDEO:
     1. Drop the video file (.mp4 works everywhere) into  assets/media/
     2. Copy a "video" block below and update:
          type:      "video"
          src:       "assets/media/your-clip.mp4"
          thumbnail: an image shown before the video is opened
                      (optional — if left out, the video's first frame is used)
          caption / category / big — same as photos

   That's it — no other file needs to change. Just save and refresh the page.
   Newest items should be added to the TOP of the array so they show first.
   ========================================================================== */

const MEDIA_ITEMS = [

    {
    type: "image",
    src: "assets/media/pic2.jpeg",
    caption: "Photo — rehearsal note",
    category: "workshop",
  },

  {
    type: "image",
    src: "assets/media/pic3.jpeg",
    caption: "Photo — craftwork",
    category: "behind-the-scenes",
  }, 

  {
    type: "image",
    src: "assets/media/pic6.jpeg",
    caption: "Photo — stage lights",
    category: "behind-the-scenes",
  },
{
    type: "media",
    src: "assets/media/vid1.mp4",
    thumbnail: "assets/media/vid1-thumb.jpg",
    caption: "Video — performance clip",
    category: "performance",
  },

  {
    type: "media",
    src: "assets/media/vid2.mp4",
    thumbnail: "assets/media/vid2-thumb.jpg",
    caption: "Video — rehearsal clip",
    category: "workshop",
  },

  {
    type: "media",
    src: "assets/media/vid3.mp4",
    thumbnail: "assets/media/vid3-thumb.jpg",
    caption: "Video — community event clip",
    category: "community",
  },

  {
    type: "image",
    src: "assets/media/pic49.JPG",
    caption: "Photo — soundcheck",
    category: "behind-the-scenes",
  },
  {
    type: "image",
    src: "assets/media/pic34.JPG",
    caption: "Photo — celebration",
    category: "community",
  },
    {
    type: "image",
    src: "assets/media/pic43.JPG",
    caption: "Photo — celebration",
    category: "community",
  },


]