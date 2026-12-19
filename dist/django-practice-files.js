export const djangoFiles={
'manage.py':String.raw`import os,sys
if __name__=='__main__':
    os.environ.setdefault('DJANGO_SETTINGS_MODULE','project.settings')
    from django.core.management import execute_from_command_line
    execute_from_command_line(sys.argv)
`,
'project/__init__.py':'',
'project/settings.py':String.raw`from pathlib import Path
import os
BASE_DIR=Path(__file__).resolve().parent.parent
DATA_DIR=Path(os.environ.get('STUDY_DJANGO_DATA_DIR',BASE_DIR/'var')).resolve()
DATA_DIR.mkdir(parents=True,exist_ok=True)
# Local teaching configuration. Public deployment requires separate production settings.
SECRET_KEY=os.environ.get('STUDY_DJANGO_SECRET','local-only-classroom-5-2-never-use-for-production-accounts')
DEBUG=False
ALLOWED_HOSTS=['127.0.0.1','localhost','testserver']
ROOT_URLCONF='project.urls'
WSGI_APPLICATION='project.wsgi.application'
INSTALLED_APPS=['django.contrib.auth','django.contrib.contenttypes','django.contrib.sessions','django.contrib.messages','django.contrib.staticfiles','study']
MIDDLEWARE=['django.middleware.security.SecurityMiddleware','django.contrib.sessions.middleware.SessionMiddleware','django.middleware.common.CommonMiddleware','django.middleware.csrf.CsrfViewMiddleware','django.contrib.auth.middleware.AuthenticationMiddleware','django.contrib.messages.middleware.MessageMiddleware','django.middleware.clickjacking.XFrameOptionsMiddleware']
TEMPLATES=[{'BACKEND':'django.template.backends.django.DjangoTemplates','DIRS':[BASE_DIR/'templates'],'APP_DIRS':True,'OPTIONS':{'context_processors':['django.template.context_processors.request','django.contrib.auth.context_processors.auth','django.contrib.messages.context_processors.messages']}}]
DATABASES={'default':{'ENGINE':'django.db.backends.sqlite3','NAME':DATA_DIR/'study.sqlite'}}
AUTH_PASSWORD_VALIDATORS=[{'NAME':'django.contrib.auth.password_validation.MinimumLengthValidator','OPTIONS':{'min_length':10}}]
LANGUAGE_CODE='zh-hans'
TIME_ZONE='Asia/Shanghai'
USE_I18N=True
USE_TZ=True
DEFAULT_AUTO_FIELD='django.db.models.BigAutoField'
STATIC_URL='/static/'
STATICFILES_DIRS=[BASE_DIR/'static']
LOGIN_URL='/accounts/login/'
LOGIN_REDIRECT_URL='/'
LOGOUT_REDIRECT_URL='/accounts/login/'
SESSION_COOKIE_HTTPONLY=True
SESSION_COOKIE_SAMESITE='Lax'
CSRF_COOKIE_SAMESITE='Lax'
SESSION_COOKIE_SECURE=False
CSRF_COOKIE_SECURE=False
DATA_UPLOAD_MAX_MEMORY_SIZE=4096
DATA_UPLOAD_MAX_NUMBER_FIELDS=20
`,
'project/urls.py':String.raw`from django.urls import path,include
from django.contrib.auth.views import LoginView,LogoutView
urlpatterns=[path('accounts/login/',LoginView.as_view(),name='login'),path('accounts/logout/',LogoutView.as_view(),name='logout'),path('',include('study.urls'))]
`,
'project/wsgi.py':String.raw`import os
from django.core.wsgi import get_wsgi_application
os.environ.setdefault('DJANGO_SETTINGS_MODULE','project.settings')
application=get_wsgi_application()
`,
'study/__init__.py':'',
'study/models.py':String.raw`from django.conf import settings
from django.db import models
from django.core.validators import MinValueValidator,MaxValueValidator
class Task(models.Model):
    owner=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.CASCADE)
    title=models.CharField('任务标题',max_length=100)
    minutes=models.PositiveSmallIntegerField('分钟',default=25,validators=[MinValueValidator(0),MaxValueValidator(120)])
    done=models.BooleanField(default=False)
    class Meta:
        ordering=['id']
        constraints=[models.CheckConstraint(condition=models.Q(minutes__gte=0,minutes__lte=120),name='study_minutes_range'),models.CheckConstraint(condition=~models.Q(title=''),name='study_title_not_empty')]
`,
'study/forms.py':String.raw`from django import forms
from .models import Task
class TaskForm(forms.ModelForm):
    class Meta:
        model=Task
        fields=['title','minutes']
        widgets={'title':forms.TextInput(attrs={'placeholder':'例如：练习QuerySet筛选','autocomplete':'off'})}
    def clean_title(self):
        title=self.cleaned_data['title'].strip()
        if not title: raise forms.ValidationError('请写一个明确的学习任务')
        return title
`,
'study/urls.py':String.raw`from django.urls import path
from . import views
urlpatterns=[path('',views.index,name='index'),path('tasks/new/',views.create,name='create'),path('tasks/<int:id>/toggle/',views.toggle,name='toggle'),path('api/tasks/',views.tasks,name='tasks'),path('health/',views.health,name='health')]
`,
'study/views.py':String.raw`from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.core.paginator import Paginator
from django.http import JsonResponse
from django.shortcuts import render,redirect,get_object_or_404
from django.views.decorators.http import require_GET,require_POST
from .models import Task
from .forms import TaskForm

def page_context(request,form=None):
    query=Task.objects.filter(owner=request.user).order_by('id')
    return {'form':form if form is not None else TaskForm(),'page':Paginator(query,8).get_page(request.GET.get('page'))}
@login_required
@require_GET
def index(request): return render(request,'study/index.html',page_context(request))
@login_required
@require_POST
def create(request):
    form=TaskForm(request.POST)
    if not form.is_valid(): return render(request,'study/index.html',page_context(request,form),status=400)
    item=form.save(commit=False)
    item.owner=request.user
    item.save()
    messages.success(request,'已加入学习清单')
    return redirect('index')
@login_required
@require_POST
def toggle(request,id):
    task=get_object_or_404(Task,pk=id,owner=request.user)
    task.done=not task.done
    task.save(update_fields=['done'])
    return redirect('index')
@login_required
@require_GET
def tasks(request):
    return JsonResponse({'user':request.user.username,'items':list(Task.objects.filter(owner=request.user).order_by('id').values('id','title','minutes','done'))})
@require_GET
def health(request): return JsonResponse({'ready':True})
`,
'study/migrations/__init__.py':'',
'study/management/__init__.py':'',
'study/management/commands/__init__.py':'',
'study/management/commands/seed_demo.py':String.raw`from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
class Command(BaseCommand):
    help='Only initialize fake localhost classroom users; never run against real student accounts.'
    def handle(self,*args,**options):
        User=get_user_model()
        for name in ['demo_alice','demo_bob']:
            user,created=User.objects.get_or_create(username=name)
            if created:
                user.set_password('StudyDemo!2026');user.save(update_fields=['password'])
        self.stdout.write('课堂假用户就绪：demo_alice / demo_bob；密码StudyDemo!2026，仅用于本机教学')
`,
'study/tests.py':String.raw`from django.test import TestCase,Client
from django.contrib.auth import get_user_model
from django.db import transaction,IntegrityError
from .models import Task
from .forms import TaskForm
class StudyTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.alice=get_user_model().objects.create_user(username='test_alice',password='TestOnly!2026')
        cls.bob=get_user_model().objects.create_user(username='test_bob',password='TestOnly!2026')
    def signed_client(self,user):
        client=Client(enforce_csrf_checks=True);client.force_login(user)
        client.get('/')
        return client,client.cookies['csrftoken'].value
    def test_login_and_logout(self):
        client=Client()
        self.assertEqual(client.get('/').status_code,302)
        self.assertFalse(client.login(username='test_alice',password='wrong'))
        self.assertTrue(client.login(username='test_alice',password='TestOnly!2026'))
        self.assertEqual(client.get('/api/tasks/').json()['user'],'test_alice')
        self.assertEqual(client.get('/accounts/logout/').status_code,405)
        client.post('/accounts/logout/')
        self.assertEqual(client.get('/api/tasks/').status_code,302)
    def test_csrf_and_create(self):
        client,token=self.signed_client(self.alice)
        self.assertEqual(client.post('/tasks/new/',{'title':'Java','minutes':'0'}).status_code,403)
        self.assertEqual(client.post('/tasks/new/',{'title':'Java','minutes':'0','owner':str(self.bob.pk),'csrfmiddlewaretoken':token}).status_code,302)
        item=Task.objects.get();self.assertEqual(item.owner,self.alice);self.assertEqual(item.minutes,0)
    def test_validation(self):
        for data in [{'title':' ','minutes':'25'},{'title':'x'*101,'minutes':'25'},{'title':'Java','minutes':'-1'},{'title':'Java','minutes':'121'},{'title':'Java','minutes':'1.5'},{'title':'Java','minutes':'word'}]:
            self.assertFalse(TaskForm(data).is_valid(),data)
        self.assertTrue(TaskForm({'title':'Java','minutes':'120'}).is_valid())
    def test_owner_and_escaping(self):
        item=Task.objects.create(owner=self.alice,title='<script>Java</script>',minutes=25)
        bob,token=self.signed_client(self.bob)
        self.assertEqual(bob.get('/api/tasks/').json()['items'],[])
        self.assertEqual(bob.post(f'/tasks/{item.pk}/toggle/',{'csrfmiddlewaretoken':token}).status_code,404)
        alice,token=self.signed_client(self.alice)
        self.assertContains(alice.get('/'),'&lt;script&gt;Java&lt;/script&gt;')
        self.assertEqual(alice.get(f'/tasks/{item.pk}/toggle/').status_code,405)
        self.assertEqual(alice.post(f'/tasks/{item.pk}/toggle/',{'csrfmiddlewaretoken':token}).status_code,302)
        item.refresh_from_db();self.assertTrue(item.done)
    def test_database_constraint(self):
        with self.assertRaises(IntegrityError),transaction.atomic():
            Task.objects.create(owner=self.alice,title='Bad',minutes=121)
        self.assertEqual(Task.objects.count(),0)
    def test_queries_and_empty(self):
        with self.assertNumQueries(1): self.assertEqual(list(Task.objects.filter(owner=self.alice)),[])
        Task.objects.create(owner=self.alice,title='First',minutes=0)
        self.client.force_login(self.alice)
        self.assertContains(self.client.get('/?page=999'),'First')
        self.assertContains(self.client.get('/?page=invalid'),'First')
`,
'templates/base.html':String.raw`{% load static %}<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>仰望星空 · Django本机练习</title><link rel="stylesheet" href="{% static 'style.css' %}"></head><body><header><a href="/">仰望星空 <small>Django 课堂工程</small></a>{% if user.is_authenticated %}<div class="account"><span>{{ user.username }}</span><form method="post" action="{% url 'logout' %}">{% csrf_token %}<button class="quiet">退出</button></form></div>{% endif %}</header><main>{% if messages %}<div role="status">{% for message in messages %}<p class="message">{{ message }}</p>{% endfor %}</div>{% endif %}{% block content %}{% endblock %}</main><footer>本机教学 · 假用户与独立数据库 · 请勿直接公开部署</footer></body></html>`,
'templates/registration/login.html':String.raw`{% extends 'base.html' %}{% block content %}<section class="login"><p class="eyebrow">从一个小任务开始</p><h1>登录课堂练习</h1><p class="muted">此处是配套本机工程，不是学习网站的正式账号。</p><form method="post">{% csrf_token %}{{ form.non_field_errors }}<div class="fields">{{ form.username.as_field_group }}{{ form.password.as_field_group }}</div>{% if next %}<input type="hidden" name="next" value="{{ next }}">{% endif %}<button>进入清单</button></form></section>{% endblock %}`,
'templates/study/index.html':String.raw`{% extends 'base.html' %}{% block content %}<p class="eyebrow">学一点，亲手做一点</p><h1>我的学习清单</h1><p class="muted">写下一个明确的小任务，完成后再继续。</p><section class="compose"><form method="post" action="{% url 'create' %}">{% csrf_token %}{{ form.non_field_errors }}<div class="fields">{{ form.title.as_field_group }}{{ form.minutes.as_field_group }}</div><button>加入清单</button></form></section><section aria-label="任务清单"><div class="section-title"><h2>接着学</h2><span>{{ page.paginator.count }} 项</span></div><ul>{% for item in page %}<li><div><strong>{{ item.title }}</strong><p class="muted">{{ item.minutes }}分钟 · {% if item.done %}已完成{% else %}待练习{% endif %}</p></div><form method="post" action="{% url 'toggle' item.id %}">{% csrf_token %}<button class="quiet">{% if item.done %}重新练习{% else %}标为完成{% endif %}</button></form></li>{% empty %}<li class="muted">还没有任务，从上面添加第一项。</li>{% endfor %}</ul>{% if page.has_other_pages %}<nav class="pagination" aria-label="清单分页">{% if page.has_previous %}<a href="?page={{ page.previous_page_number }}">上一页</a>{% endif %}<span>{{ page.number }} / {{ page.paginator.num_pages }}</span>{% if page.has_next %}<a href="?page={{ page.next_page_number }}">下一页</a>{% endif %}</nav>{% endif %}</section>{% endblock %}`,
'static/style.css':String.raw`*{box-sizing:border-box}body{margin:0;background:#f2f6fb;color:#24334b;font:16px/1.7 system-ui,"Microsoft YaHei",sans-serif}header,main,footer{width:min(880px,calc(100% - 40px));margin:auto}header{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:24px 0;border-bottom:1px solid #dce4ed}a{color:inherit;text-decoration:none}small,.muted,footer{color:#718096}small{display:block;font-size:12px}.account{display:flex;gap:14px;align-items:center}.account form{margin:0}main{padding:42px 0 24px}h1{font-size:clamp(30px,5vw,42px);line-height:1.3;margin:6px 0 12px}h2{font-size:21px;margin:0}.eyebrow{font-size:13px;letter-spacing:.12em;color:#5e7da3}.compose,.login{background:#fff;padding:28px;border:1px solid #e0e8f2;border-radius:20px;margin:28px 0}.login{max-width:540px;margin:24px auto}.fields{display:grid;gap:8px}label{font-weight:600;font-size:14px}input{width:100%;min-width:0;padding:12px 14px;border:1px solid #ced9e7;background:#f9fbff;border-radius:10px;font:inherit;margin-bottom:12px}button{font:inherit;color:#fff;background:#527bab;border:1px solid transparent;border-radius:10px;padding:10px 18px;cursor:pointer;white-space:nowrap}.quiet{background:#e7eef7;color:#34577f}button:hover{filter:brightness(.95)}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid #8caed4;outline-offset:3px}.section-title{display:flex;align-items:center;justify-content:space-between;margin:26px 0 14px}ul{list-style:none;padding:0;margin:0}li{display:flex;justify-content:space-between;align-items:center;gap:18px;padding:20px;background:#fff;border:1px solid #e0e8f2;border-radius:14px;margin:10px 0}li>div{min-width:0;overflow-wrap:anywhere}li p{margin:4px 0 0;font-size:14px}.message{padding:12px 16px;border-radius:10px;background:#e2eee7;color:#3b6651}.errorlist{color:#a74242;font-size:14px;list-style:disc;padding-left:20px}.errorlist li{display:list-item;border:0;padding:0;background:none}.pagination{display:flex;justify-content:center;gap:20px;padding:24px}footer{font-size:12px;padding:30px 0}@media(max-width:480px){header,main,footer{width:calc(100% - 28px)}header{align-items:flex-start}.account{font-size:13px;gap:8px}.compose,.login{padding:20px}li{padding:16px;align-items:flex-start;flex-direction:column}.quiet{padding:8px 12px}}
`
};

djangoFiles['study/migrations/0001_initial.py']="# Generated by Django 5.2.19 on 2026-11-14 03:52\r\n\r\nimport django.core.validators\r\nimport django.db.models.deletion\r\nfrom django.conf import settings\r\nfrom django.db import migrations, models\r\n\r\n\r\nclass Migration(migrations.Migration):\r\n\r\n    initial = True\r\n\r\n    dependencies = [\r\n        migrations.swappable_dependency(settings.AUTH_USER_MODEL),\r\n    ]\r\n\r\n    operations = [\r\n        migrations.CreateModel(\r\n            name='Task',\r\n            fields=[\r\n                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),\r\n                ('title', models.CharField(max_length=100, verbose_name='任务标题')),\r\n                ('minutes', models.PositiveSmallIntegerField(default=25, validators=[django.core.validators.MinValueValidator(0), django.core.validators.MaxValueValidator(120)], verbose_name='分钟')),\r\n                ('done', models.BooleanField(default=False)),\r\n                ('owner', models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, to=settings.AUTH_USER_MODEL)),\r\n            ],\r\n            options={\r\n                'ordering': ['id'],\r\n                'constraints': [models.CheckConstraint(condition=models.Q(('minutes__gte', 0), ('minutes__lte', 120)), name='study_minutes_range'), models.CheckConstraint(condition=models.Q(('title', ''), _negated=True), name='study_title_not_empty')],\r\n            },\r\n        ),\r\n    ]\r\n";
