<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\Category;
use App\Models\User;

class FrontController extends Controller
{
    public function blog()
    {
        $categories = Category::orderBy('id','DESC')->get();
        $feature_posts = Post::orderBy('id','DESC')->limit(1)->get();
        $feature_post_id = $feature_posts->pluck('id')->toArray();
        $posts = Post::whereNotIn('id', $feature_post_id)->orderBy('id','DESC')->paginate(4);

        return view('front.blog', compact('posts','categories','feature_posts'));
    }
    
    public function blogPost($id)
    {
        $post = Post::find($id);
        $category = Category::find($post->category_id);
        $user = User::find($post->user_id);
        return view('front.blog-post', compact('post','category','user'));
    }

    public function postCategory($category_id){
        $posts = Post::where('category_id',$category_id)->orderBy('id','DESC')->paginate(8);
        return view('front.posts-category',compact('posts'));
    }
}
