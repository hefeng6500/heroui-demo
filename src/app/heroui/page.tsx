"use client";

import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Input,
  Textarea,
  Select,
  SelectItem,
  Switch,
  Checkbox,
  Radio,
  RadioGroup,
  Chip,
  Avatar,
  Badge,
  Progress,
  Spinner,
  Divider,
  Link,
  Image,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Tabs,
  Tab,
  Accordion,
  AccordionItem,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Pagination,
  Breadcrumbs,
  BreadcrumbItem,
  Tooltip,
  Popover,
  PopoverTrigger,
  PopoverContent,
  Slider,
  DatePicker,
  TimeInput,
  Autocomplete,
  AutocompleteItem,
} from "@heroui/react";
import { useState } from "react";

export default function Page() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [selectedValue, setSelectedValue] = useState("option1");
  const [sliderValue, setSliderValue] = useState(50);

  const tableData = [
    { id: 1, name: "张三", email: "zhangsan@example.com", role: "开发者" },
    { id: 2, name: "李四", email: "lisi@example.com", role: "设计师" },
    { id: 3, name: "王五", email: "wangwu@example.com", role: "产品经理" },
  ];

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* 页面标题 */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            HeroUI 组件演示
          </h1>
          <p className="text-lg text-gray-600">
            展示 HeroUI 组件库的各种组件和功能
          </p>
        </div>

        {/* 按钮组件 */}
        <Card className="p-6">
          <CardHeader>
            <h2 className="text-2xl font-semibold">按钮组件</h2>
          </CardHeader>
          <CardBody className="space-y-4">
            <div className="flex flex-wrap gap-4">
              <Button color="primary">主要按钮</Button>
              <Button color="secondary">次要按钮</Button>
              <Button color="success">成功按钮</Button>
              <Button color="warning">警告按钮</Button>
              <Button color="danger">危险按钮</Button>
              <Button variant="ghost">幽灵按钮</Button>
              <Button variant="bordered">边框按钮</Button>
              <Button variant="light">轻量按钮</Button>
              <Button isLoading>加载中</Button>
              <Button isDisabled>禁用按钮</Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button size="sm">小按钮</Button>
              <Button size="md">中等按钮</Button>
              <Button size="lg">大按钮</Button>
              <Button radius="full" color="primary">
                圆形按钮
              </Button>
            </div>
          </CardBody>
        </Card>

        {/* 输入组件 */}
        <Card className="p-6">
          <CardHeader>
            <h2 className="text-2xl font-semibold">输入组件</h2>
          </CardHeader>
          <CardBody className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="用户名"
                placeholder="请输入用户名"
                variant="bordered"
              />
              <Input
                label="邮箱"
                placeholder="请输入邮箱"
                type="email"
                variant="underlined"
              />
              <Input
                label="密码"
                placeholder="请输入密码"
                type="password"
                variant="faded"
              />
              <Select label="选择城市" placeholder="请选择城市">
                <SelectItem key="beijing">北京</SelectItem>
                <SelectItem key="shanghai">上海</SelectItem>
                <SelectItem key="guangzhou">广州</SelectItem>
                <SelectItem key="shenzhen">深圳</SelectItem>
              </Select>
            </div>
            <Textarea
              label="描述"
              placeholder="请输入描述信息"
              className="max-w-full"
            />
            <div className="space-y-4">
              <Autocomplete label="搜索框" placeholder="输入关键词搜索">
                <AutocompleteItem key="react">React</AutocompleteItem>
                <AutocompleteItem key="vue">Vue</AutocompleteItem>
                <AutocompleteItem key="angular">Angular</AutocompleteItem>
                <AutocompleteItem key="svelte">Svelte</AutocompleteItem>
              </Autocomplete>
            </div>
          </CardBody>
        </Card>

        {/* 选择组件 */}
        <Card className="p-6">
          <CardHeader>
            <h2 className="text-2xl font-semibold">选择组件</h2>
          </CardHeader>
          <CardBody className="space-y-6">
            <div className="flex flex-wrap gap-6">
              <Switch defaultSelected>开关组件</Switch>
              <Switch color="secondary">次要开关</Switch>
              <Switch color="success">成功开关</Switch>
            </div>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-4">
                <Checkbox defaultSelected>复选框 1</Checkbox>
                <Checkbox color="secondary">复选框 2</Checkbox>
                <Checkbox color="success">复选框 3</Checkbox>
                <Checkbox color="warning">复选框 4</Checkbox>
              </div>
              <RadioGroup
                label="选择你喜欢的框架"
                value={selectedValue}
                onValueChange={setSelectedValue}
              >
                <Radio value="react">React</Radio>
                <Radio value="vue">Vue</Radio>
                <Radio value="angular">Angular</Radio>
                <Radio value="svelte">Svelte</Radio>
              </RadioGroup>
            </div>
          </CardBody>
        </Card>

        {/* 显示组件 */}
        <Card className="p-6">
          <CardHeader>
            <h2 className="text-2xl font-semibold">显示组件</h2>
          </CardHeader>
          <CardBody className="space-y-6">
            <div className="flex flex-wrap gap-4">
              <Chip color="primary">主要标签</Chip>
              <Chip color="secondary">次要标签</Chip>
              <Chip color="success">成功标签</Chip>
              <Chip color="warning">警告标签</Chip>
              <Chip color="danger">危险标签</Chip>
              <Chip variant="bordered">边框标签</Chip>
              <Chip variant="dot">点状标签</Chip>
            </div>
            <div className="flex flex-wrap gap-4 items-center">
              <Avatar
                src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
                size="sm"
              />
              <Avatar
                src="https://i.pravatar.cc/150?u=a04258a2462d826712d"
                size="md"
              />
              <Avatar
                src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
                size="lg"
              />
              <Badge content="99+" color="danger">
                <Avatar
                  src="https://i.pravatar.cc/150?u=a04258114e29026302d"
                  size="md"
                />
              </Badge>
            </div>
            <div className="space-y-4">
              <Progress
                label="下载进度"
                value={65}
                className="max-w-md"
                color="primary"
              />
              <Progress
                label="上传进度"
                value={80}
                className="max-w-md"
                color="success"
              />
              <div className="flex gap-4 items-center">
                <Spinner size="sm" />
                <Spinner size="md" color="secondary" />
                <Spinner size="lg" color="success" />
              </div>
            </div>
          </CardBody>
        </Card>

        {/* 滑块和日期组件 */}
        <Card className="p-6">
          <CardHeader>
            <h2 className="text-2xl font-semibold">滑块和日期组件</h2>
          </CardHeader>
          <CardBody className="space-y-6">
            <div className="space-y-4">
              <Slider
                label="音量"
                step={1}
                maxValue={100}
                minValue={0}
                value={sliderValue}
                onChange={value =>
                  setSliderValue(Array.isArray(value) ? value[0] : value)
                }
                className="max-w-md"
                color="primary"
              />
              <p className="text-sm text-gray-600">当前值: {sliderValue}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
              <DatePicker label="选择日期" />
              <TimeInput label="选择时间" />
            </div>
          </CardBody>
        </Card>

        {/* 导航组件 */}
        <Card className="p-6">
          <CardHeader>
            <h2 className="text-2xl font-semibold">导航组件</h2>
          </CardHeader>
          <CardBody className="space-y-6">
            <Breadcrumbs>
              <BreadcrumbItem>首页</BreadcrumbItem>
              <BreadcrumbItem>产品</BreadcrumbItem>
              <BreadcrumbItem>详情</BreadcrumbItem>
            </Breadcrumbs>
            <Tabs aria-label="选项卡">
              <Tab key="photos" title="照片">
                <Card>
                  <CardBody>
                    这里是照片内容。可以展示各种图片和相册功能。
                  </CardBody>
                </Card>
              </Tab>
              <Tab key="music" title="音乐">
                <Card>
                  <CardBody>
                    这里是音乐内容。可以展示播放列表和音乐控制器。
                  </CardBody>
                </Card>
              </Tab>
              <Tab key="videos" title="视频">
                <Card>
                  <CardBody>
                    这里是视频内容。可以展示视频播放器和视频列表。
                  </CardBody>
                </Card>
              </Tab>
            </Tabs>
          </CardBody>
        </Card>

        {/* 折叠面板 */}
        <Card className="p-6">
          <CardHeader>
            <h2 className="text-2xl font-semibold">折叠面板</h2>
          </CardHeader>
          <CardBody>
            <Accordion>
              <AccordionItem key="1" aria-label="关于我们" title="关于我们">
                我们是一家专注于用户体验的技术公司，致力于为用户提供最优质的产品和服务。
              </AccordionItem>
              <AccordionItem key="2" aria-label="产品特性" title="产品特性">
                我们的产品具有高性能、易用性、可扩展性等特点，能够满足各种业务需求。
              </AccordionItem>
              <AccordionItem key="3" aria-label="联系方式" title="联系方式">
                您可以通过邮箱、电话或在线客服与我们取得联系，我们将竭诚为您服务。
              </AccordionItem>
            </Accordion>
          </CardBody>
        </Card>

        {/* 表格组件 */}
        <Card className="p-6">
          <CardHeader>
            <h2 className="text-2xl font-semibold">表格组件</h2>
          </CardHeader>
          <CardBody>
            <Table aria-label="用户表格">
              <TableHeader>
                <TableColumn>ID</TableColumn>
                <TableColumn>姓名</TableColumn>
                <TableColumn>邮箱</TableColumn>
                <TableColumn>角色</TableColumn>
              </TableHeader>
              <TableBody>
                {tableData.map(user => (
                  <TableRow key={user.id}>
                    <TableCell>{user.id}</TableCell>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.role}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="flex justify-center mt-4">
              <Pagination total={10} initialPage={1} />
            </div>
          </CardBody>
        </Card>

        {/* 交互组件 */}
        <Card className="p-6">
          <CardHeader>
            <h2 className="text-2xl font-semibold">交互组件</h2>
          </CardHeader>
          <CardBody className="space-y-6">
            <div className="flex flex-wrap gap-4">
              <Button onPress={onOpen} color="primary">
                打开模态框
              </Button>
              <Dropdown>
                <DropdownTrigger>
                  <Button variant="bordered">下拉菜单</Button>
                </DropdownTrigger>
                <DropdownMenu aria-label="静态操作">
                  <DropdownItem key="new">新建文件</DropdownItem>
                  <DropdownItem key="copy">复制链接</DropdownItem>
                  <DropdownItem key="edit">编辑文件</DropdownItem>
                  <DropdownItem
                    key="delete"
                    className="text-danger"
                    color="danger"
                  >
                    删除文件
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
              <Tooltip content="这是一个提示信息">
                <Button variant="ghost">悬停查看提示</Button>
              </Tooltip>
              <Popover placement="top">
                <PopoverTrigger>
                  <Button variant="flat">弹出框</Button>
                </PopoverTrigger>
                <PopoverContent>
                  <div className="px-1 py-2">
                    <div className="text-small font-bold">弹出框标题</div>
                    <div className="text-tiny">这是弹出框的内容区域</div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </CardBody>
        </Card>

        {/* 其他组件 */}
        <Card className="p-6">
          <CardHeader>
            <h2 className="text-2xl font-semibold">其他组件</h2>
          </CardHeader>
          <CardBody className="space-y-6">
            <div className="space-y-4">
              <Link href="#" color="primary">
                这是一个链接
              </Link>
              <Divider />
              <Image
                width={300}
                alt="示例图片"
                src="https://nextui.org/images/hero-card-complete.jpeg"
                className="rounded-lg"
              />
            </div>
          </CardBody>
        </Card>

        {/* 模态框 */}
        <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
          <ModalContent>
            {onClose => (
              <>
                <ModalHeader className="flex flex-col gap-1">
                  模态框标题
                </ModalHeader>
                <ModalBody>
                  <p>
                    这是一个模态框的示例内容。您可以在这里放置任何需要的信息或表单。
                  </p>
                  <p>
                    模态框是一种很好的方式来显示重要信息或收集用户输入，而不需要离开当前页面。
                  </p>
                </ModalBody>
                <ModalFooter>
                  <Button color="danger" variant="light" onPress={onClose}>
                    取消
                  </Button>
                  <Button color="primary" onPress={onClose}>
                    确认
                  </Button>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </Modal>
      </div>
    </div>
  );
}
