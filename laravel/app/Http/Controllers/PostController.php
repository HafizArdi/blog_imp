<?php

namespace App\Http\Controllers;
use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;

class PostController extends Controller
{
    use AuthorizesRequests;   

    public function index(Request $request){
        $posts = Post::with('user:id,name')->orderBy('created_at','desc')->paginate(10);
        
        return response()->json($posts);
    }

    public function show(Post $post){
        $post->load('user:id,name');
        
        return response()->json($post);
    }

    public function store(Request $request){
        $validate = $request->validate([
            'title' =>  'required|string|max:255',
            'body'  =>  'required|string'
        ]);
        
        $post = Post::create([
            'title'     =>  $validate['title'],
            'body'      =>  $validate['body'],
            'user_id'   =>  $request->user()->id,
        ]);
        
        return response()->json($post, 201);
    }

     public function update(Request $request, Post $post){
        $this->authorize('update',$post);
        
        $validate = $request->validate([
            'title' =>  'required|string|max:255',
            'body'  =>  'required|string'
        ]);
        
        $post->update($validate);
        
        return response()->json($post);
    }
    
    public function destroy(Request $request, Post $post){
        $this->authorize('delete',$post);
        
        $post->delete();
        
        return response()->json(['message'=>'Deleted']);
    }
}
