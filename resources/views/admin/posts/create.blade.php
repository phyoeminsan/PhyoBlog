@extends('layouts.admin')
@section('content')
    <div class="container-fluid px-4">
        <div class="my-3">
            <h3 class="my-4 d-inline">Create Posts</h3>
            <a href="{{ route('backend.posts.index') }}" class="btn btn-danger float-end">Cancel</a>
        </div>

        <ol class="breadcrumb mb-4">
            <li class="breadcrumb-item"><a href="{{ route('backend.dashboard') }}">Dashboard</a></li>
            <li class="breadcrumb-item"><a href="{{ route('backend.posts.index') }}">Posts</a></li>
            <li class="breadcrumb-item active">Item Create</li>
        </ol>

        <div class="card mb-4">
            <div class="card-header">
                <i class="fas fa-table me-1"></i>
                Posts List
            </div>
            <div class="card-body">
                <form action="{{ route('backend.posts.store') }}" method="post" enctype="multipart/form-data">
                    @csrf
                    <div class="mb-3">
                        <label for="title">Title</label>
                        <input type="text" name="title" id="title" class="form-control @error('title') is-invalid
                        @enderror" value="{{ old('title') }}">   
                        @error('title')
                            <div class="invalid-feedback">{{ $message }}</div>
                        @enderror               
                    </div>
                    <div class="mb-3">
                        <label for="image">Image</label>
                        <input type="file" accept=".jpg,.jpeg,.png,.webp" name="image" id="image" class="form-control @error('image') is-invalid
                        @enderror" value="{{ old('image') }}">
                        @error('image')
                            <div class="invalid-feedback">{{ $message }}</div>
                        @enderror 
                    </div>
                    <div class="mb-3">
                        <label for="description">Description</label>
                        <textarea name="description" id="description" class="form-control @error('description') is-invalid
                        @enderror">{{ old('description') }}</textarea>
                        @error('description')
                            <div class="invalid-feedback">{{ $message }}</div>
                        @enderror 
                    </div>
                    <div class="mb-3">
                        <label for="category_id">Cateogry</label>
                        <select class="form-select @error('category_id') is-invalid
                        @enderror" id="category_id" name="category_id">
                            <option value="">Choose...</option>
                            @foreach ($categories as $category)
                                <option value="{{ $category->id }}" {{ old('category_id')== $category->id?'selected':'' }}>{{ $category->name }}</option>
                            @endforeach
                        </select>
                        @error('category_id')
                            <div class="invalid-feedback">{{ $message }}</div>
                        @enderror 
                    </div>
                    <input type="hidden" name="user_id" value="1">
                    <div class="d-grid gap-2">
                        <button type="submit" class="btn btn-primary">Save</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
@endsection