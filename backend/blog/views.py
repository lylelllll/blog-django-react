"""Blog views"""
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import Post, Comment
from .serializers import PostSerializer, CommentSerializer

class PostListCreateView(generics.ListCreateAPIView):
    queryset = Post.objects.filter(is_published=True)
    serializer_class = PostSerializer
    
    def perform_create(self, serializer):
        # 简化：自动分配第一个用户作为作者
        from django.contrib.auth.models import User
        user, _ = User.objects.get_or_create(
            username='admin',
            defaults={'email': 'admin@example.com'}
        )
        serializer.save(author=user)

class PostDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    lookup_field = 'pk'
    
    def get(self, request, *args, **kwargs):
        post = self.get_object()
        post.views += 1
        post.save()
        return super().get(request, *args, **kwargs)

class CommentListCreateView(generics.ListCreateAPIView):
    serializer_class = CommentSerializer
    
    def get_queryset(self):
        post_id = self.kwargs.get('post_id')
        return Comment.objects.filter(post_id=post_id)
    
    def perform_create(self, serializer):
        post_id = self.kwargs.get('post_id')
        post = get_object_or_404(Post, pk=post_id)
        serializer.save(post=post)

class PostStatsView(APIView):
    def get(self, request):
        total_posts = Post.objects.filter(is_published=True).count()
        total_views = sum(post.views for post in Post.objects.all())
        return Response({
            'total_posts': total_posts,
            'total_views': total_views,
        })
